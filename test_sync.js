const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const axios=require('axios');
const {syncInto}=require('./auto_sync');
const {syncTransaction}=require('./sync_transaction');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'sportoto-sync-'));
const originalGet=axios.get,originalLog=console.log,originalError=console.error,originalKey=process.env.ODDS_API_KEY;
(async()=>{
  try {
    for(const file of ['data/sportoto_data.js','data/active_model.json','data/prospective_experiment.json','data/baseline_comparison.json','data/live.json','index.html']) {
      const target=path.join(root,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(file,target);
    }
    delete process.env.ODDS_API_KEY;
    let fail=false,roundCloseDate='2030-01-01T10:00:00Z';
    axios.get=async url=>{
      if(url.includes('/GameRound?'))return {data:{object:[{id:99,name:'Test round',roundCloseDate}]}};
      if(url.includes('/GetGameMatches/'))return {data:{object:Array.from({length:15},(_,i)=>({match:{id:'fixture-'+i,date:'2030-01-01T12:00:00Z',tournamentId:1,homeTeam:{name:'Galatasaray'},awayTeam:{name:'Fenerbahce'}}}))}};
      if(url.includes('/standings')) {
        if(fail)throw new Error('simulated source timeout');
        return {data:{season:{displayName:'test'},children:[{standings:{entries:['Galatasaray','Fenerbahce'].map(displayName=>({team:{displayName},stats:Object.entries({gamesPlayed:10,points:20,pointsFor:18,pointsAgainst:10,pointDifferential:8}).map(([name,value])=>({name,value}))}))}}]}};
      }
      throw new Error('Unexpected URL');
    };
    console.log=()=>{};console.error=()=>{};
    await syncTransaction(root,syncInto);
    const live=JSON.parse(fs.readFileSync(path.join(root,'data/live.json'),'utf8'));
    assert.equal(live.round.id,99);assert.equal(live.fixtures[0].providerId,'fixture-0');
    assert.equal(JSON.parse(fs.readFileSync(path.join(root,'data/health.json'),'utf8')).supportedFixtures,15);
    assert.equal(JSON.parse(fs.readFileSync(path.join(root,'data/evaluation/status.json'),'utf8')).captured,15);
    const paired=JSON.parse(fs.readFileSync(path.join(root,'data/evaluation/paired',require('./data/prospective_experiment.json').experimentId,'report.json'),'utf8'));
    assert.equal(paired.totalForecasts,15);assert.equal(paired.evaluated,0);assert.equal(paired.release.eligible,false);
    const comparison=require('./data/baseline_comparison.json');
    const comparisonDir=path.join(root,'data/evaluation/paired',comparison.experimentId);
    const report=JSON.parse(fs.readFileSync(path.join(comparisonDir,'report.json'),'utf8'));
    assert.equal(report.totalForecasts,15);
    assert.equal(report.incumbentVersion,'composite-v2');
    assert.equal(report.candidateVersion,'baseline-v1');
    assert.deepEqual(report.excluded,{'awaiting-confirmed-final':15});
    const forecastDir=path.join(comparisonDir,'forecasts');
    const forecast=JSON.parse(fs.readFileSync(path.join(forecastDir,fs.readdirSync(forecastDir)[0]),'utf8'));
    const {FeatureEngineering}=require('./ml/baseline_v1_feature_engineering');
    const {PredictionEngine}=require('./ml/prediction_engine');
    const vectors=FeatureEngineering.buildAllFeatureVectors(live.teams,[]);
    const {home,away}=forecast.fixture;
    assert.deepEqual(forecast.predictions.candidate,PredictionEngine.predictMatchOutcome(vectors[home],vectors[away],FeatureEngineering,null,null,comparison.candidate.params));
    const trainingFile='data/evaluation/training.json';
    assert.equal(JSON.parse(fs.readFileSync(path.join(root,trainingFile),'utf8')).phase,'waiting-for-data');
    const {trainChallenger}=require('./automatic_training');
    const teams=[live.teams.find(team=>team.code===home),{...live.teams.find(team=>team.code===home),code:away}];
    const examples=Array.from({length:150},(_,i)=>{
      const roundId=Math.floor(i/10);
      const kickoff=new Date(Date.UTC(2020,0,1+7*roundId));
      return {forecast:{providerId:'train-'+i,roundId,fixture:{home,away,kickoff:kickoff.toISOString()}},
        inputs:{teams},result:{outcome:'X'},observedAt:new Date(kickoff.getTime()+86400000).toISOString(),resultHash:'result-'+i};
    });
    const trained=trainChallenger(examples,live.model,comparison);
    assert.equal(trained.phase,'prospective-trial');
    assert.equal(trained.trainMatches,110);
    assert.equal(trained.validationMatches,40);
    assert.ok(trained.protocol.candidate.params.drawBase>live.model.params.drawBase);
    assert.equal(trainChallenger(examples,live.model,comparison,trained.lastAttempt).phase,'waiting-for-new-rounds');
    const prospective=path.join(root,'trained-trial');
    const status=require('./paired_records').recordPaired(live,trained.protocol,prospective);
    assert.equal(status.captured,15);
    assert.deepEqual(require('./evaluate_paired').evaluatePaired(prospective).excluded,{'awaiting-confirmed-final':15});
    const files=['data/live.json','data/sportoto_data.js','index.html','data/evaluation/status.json',trainingFile];
    const before=files.map(f=>fs.readFileSync(path.join(root,f),'utf8'));
    fail=true;await assert.rejects(syncTransaction(root,syncInto),/simulated source timeout/);
    assert.deepEqual(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')),before);
    fail=false;
    roundCloseDate='2026-08-08T16:55:00Z';
    await assert.rejects(syncTransaction(root,syncInto),/older round than the saved snapshot/);
    assert.deepEqual(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')),before);
  } finally {
    axios.get=originalGet;console.log=originalLog;console.error=originalError;
    if(originalKey===undefined)delete process.env.ODDS_API_KEY;else process.env.ODDS_API_KEY=originalKey;
    fs.rmSync(root,{recursive:true,force:true});
  }
  console.log('Passed: full mocked sync, staged imports/publication/records/health and provider-timeout preservation.');
})().catch(error=>{console.error(error);process.exitCode=1;});
