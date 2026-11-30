const {digest}=require('./evaluation_records');
const {evidenceRequirements}=require('./release_gate');

function selectModel(active, protocol, report) {
  if(report.experimentId!==protocol.experimentId||report.incumbentVersion!==protocol.incumbent.version||report.candidateVersion!==protocol.candidate.version)return null;
  const current=active.version===protocol.incumbent.version?'incumbent':'candidate';
  const next=current==='incumbent'?'candidate':'incumbent';
  if(active.version!==protocol[current].version||digest(active.params)!==digest(protocol[current].params))return null;
  if(report.evaluated<evidenceRequirements.settled||report.identicalFixtureSet!==true)return null;
  const winner=report[next],loser=report[current],baseline=report.baseline;
  const metrics=['accuracy','logLoss','brierScore','calibrationError'];
  if(![winner,loser,baseline].every(row=>row.count===report.evaluated&&metrics.every(key=>Number.isFinite(row[key]))))return null;
  if(winner.logLoss>=Math.min(loser.logLoss,baseline.logLoss)||winner.accuracy<Math.max(loser.accuracy,baseline.accuracy)||winner.brierScore>loser.brierScore||winner.calibrationError>loser.calibrationError)return null;
  const againstActive=report.pairedIntervals.incumbent;
  const againstBaseline=current==='incumbent'?report.pairedIntervals.baseline:report.pairedIntervals.incumbentAgainstBaseline;
  if(![againstActive,againstBaseline].every(interval=>interval?.groups>=2))return null;
  const activeBound=current==='incumbent'?againstActive?.upper:Number.isFinite(againstActive?.lower)?-againstActive.lower:null;
  if(!Number.isFinite(activeBound)||activeBound>=0||!Number.isFinite(againstBaseline.upper)||againstBaseline.upper>=0)return null;
  const leagues=Object.values(report.byLeague);
  if(!leagues.length||leagues.some(league=>league.count<evidenceRequirements.perLeague||league[next].logLoss>league[current].logLoss))return null;
  if(['1','X','2'].some(outcome=>!Number.isFinite(winner.recall[outcome])||winner.recall[outcome]<loser.recall[outcome]))return null;
  return {...active,version:protocol[next].version,params:protocol[next].params,validationStatus:'automatically-selected',
    ...(protocol.training&&protocol.incumbent.featureSource?{featureSource:protocol.incumbent.featureSource}:{})};
}
module.exports={selectModel};
