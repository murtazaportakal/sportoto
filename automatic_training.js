const fs=require('node:fs');
const path=require('node:path');
const {digest}=require('./evaluation_records');
const {PredictionEngine}=require('./ml/prediction_engine');
const {summarize}=require('./ml/evaluation_metrics');

const requirements={trainMatches:100,validationMatches:30,trainRounds:8,validationRounds:3,newRounds:3};
const legacySource='ml/baseline_v1_feature_engineering.js';

function featureSource(model) {
  return model.version==='baseline-v1'||model.featureSource===legacySource?legacySource:'ml/feature_engineering.js';
}

function trainChallenger(samples,active,reference,previous) {
  const source=featureSource(active);
  const ordered=[...samples].sort((a,b)=>Date.parse(a.forecast.fixture.kickoff)-Date.parse(b.forecast.fixture.kickoff)
    ||String(a.forecast.providerId).localeCompare(String(b.forecast.providerId)));
  const groups=new Map();
  for(const sample of ordered) {
    const round=String(sample.forecast.roundId);
    if(!groups.has(round))groups.set(round,[]);
    groups.get(round).push(sample);
  }
  const roundIds=[...groups.keys()];
  const validationRounds=Math.max(requirements.validationRounds,Math.ceil(roundIds.length/4));
  const validation=roundIds.slice(-validationRounds).flatMap(round=>groups.get(round));
  const cutoff=Date.parse(validation[0]?.forecast.fixture.kickoff);
  const train=roundIds.slice(0,-validationRounds).flatMap(round=>groups.get(round))
    .filter(sample=>Date.parse(sample.observedAt)<cutoff&&Date.parse(sample.forecast.fixture.kickoff)<cutoff);
  const trainRounds=new Set(train.map(sample=>String(sample.forecast.roundId))).size;
  const status={requirements,eligibleMatches:ordered.length,eligibleRounds:roundIds.length,trainMatches:train.length,
    validationMatches:validation.length,trainRounds,validationRounds:Math.min(roundIds.length,validationRounds)};
  if(train.length<requirements.trainMatches||trainRounds<requirements.trainRounds||validation.length<requirements.validationMatches) {
    return {...status,phase:'waiting-for-data',lastAttempt:previous};
  }
  const trainingSourceHash=digest(['automatic_training.js','ml/prediction_engine.js',source].map(file=>fs.readFileSync(path.join(__dirname,file),'utf8')));
  const parent=digest({version:active.version,params:active.params,trainingSourceHash});
  if(previous?.parent===parent&&roundIds.filter(round=>!previous.roundIds.includes(round)).length<requirements.newRounds) {
    return {...status,phase:'waiting-for-new-rounds',lastAttempt:previous};
  }
  const lastAttempt={parent,roundIds};
  const {FeatureEngineering}=require('./'+source);
  const buildRows=list=>list.map(({forecast,inputs,result})=>{
    const {home,away}=forecast.fixture;
    const vectors=FeatureEngineering.buildAllFeatureVectors(inputs.teams.filter(team=>team.code===home||team.code===away),[]);
    return {home:vectors[home],away:vectors[away],actualOutcome:result.outcome};
  });
  const score=(rows,params)=>summarize(rows.map(row=>{
    const {win,draw,loss}=PredictionEngine.predictMatchOutcome(row.home,row.away,FeatureEngineering,null,null,params);
    return {actualOutcome:row.actualOutcome,probabilities:[win,draw,loss]};
  }));
  const trainingRows=buildRows(train),validationRows=buildRows(validation);
  const base=active.params;
  let best=base,bestLoss=score(trainingRows,base).logLoss;
  for(const home of [-.04,-.02,0,.02,.04])for(const draw of [-.08,-.04,0,.04,.08]) {
    const params={...base,homeAdvantageBoost:Math.min(.2,Math.max(0,+(base.homeAdvantageBoost+home).toFixed(6))),
      drawBase:Math.min(.6,Math.max(.1,+(base.drawBase+draw).toFixed(6)))};
    const loss=score(trainingRows,params).logLoss;
    if(loss<bestLoss-1e-10){best=params;bestLoss=loss;}
  }
  const incumbent=score(validationRows,base),candidate=score(validationRows,best);
  const validationMetrics={incumbent:{accuracy:incumbent.accuracy,logLoss:incumbent.logLoss},
    candidate:{accuracy:candidate.accuracy,logLoss:candidate.logLoss}};
  if(candidate.logLoss>=incumbent.logLoss||candidate.accuracy<incumbent.accuracy) {
    return {...status,phase:'challenger-rejected-on-validation',lastAttempt,validationMetrics};
  }
  const dataHash=digest({train:train.map(s=>[digest(s.forecast),s.resultHash]),validation:validation.map(s=>[digest(s.forecast),s.resultHash])});
  const experimentId='trained-'+digest({parent,dataHash,best}).slice(0,24);
  const protocol={schemaVersion:1,experimentId,modelFamily:'live-composite-v1',
    incumbent:{version:active.version,params:base,...(source===legacySource?{featureSource:source}:{})},
    candidate:{version:experimentId,params:best},baseline:reference.baseline,uniform:reference.uniform,
    training:{dataHash,trainingSourceHash,validationCutoff:new Date(cutoff).toISOString(),...status,validationMetrics}};
  return {...status,phase:'prospective-trial',lastAttempt,validationMetrics,protocol};
}

module.exports={trainChallenger,featureSource};
