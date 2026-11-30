const axios = require('axios');
const https = require('https');
const fs = require('fs');
const path = require('path');

const { getCode } = require('./team_mapping');
const { normalizeFixture } = require('./provider_fixture');

async function syncInto(directory) {
  const dataFile = path.join(directory, 'data', 'sportoto_data.js');
  const indexHtmlFile = path.join(directory, 'index.html');
  const tuneResultFile = path.join(directory, 'data', 'tuning_report.json');
  const previousFile = path.join(directory, 'data', 'live.json');
  const previous = fs.existsSync(previousFile) ? JSON.parse(fs.readFileSync(previousFile, 'utf8')) : null;
  const resolveKickoffs = require('./verified_kickoffs').kickoffResolver();
  console.log("==================================================");
  console.log("🤖 100% AUTOMATIC SPOR TOTO FIXTURES & STATS SYNC");
  console.log("==================================================");

  try {
    // 1. Fetch latest published game round directly from official Spor Toto REST API
    console.log("1. Fetching latest bulletin from official Spor Toto API...");
    const httpsAgent = new https.Agent();

    // Try current season
    const now = new Date();
    const seasonStart = now.getUTCFullYear() - (now.getUTCMonth() < 6 ? 1 : 0);
    const years = [0, 1, 2].map(offset => `${seasonStart-offset}/${seasonStart-offset+1}`);
    let latestRound = null;

    for (const yr of years) {
      try {
        const res = await axios.get(`https://webapi.sportoto.gov.tr/api/GameRound?year=${encodeURIComponent(yr)}&isPublished=true`, { httpsAgent, timeout: 8000 });
        if (res.data && res.data.object && res.data.object.length > 0) {
          const sorted = res.data.object.sort((a, b) => new Date(b.roundCloseDate) - new Date(a.roundCloseDate));
          latestRound = sorted[0];
          break;
        }
      } catch (e) {}
    }

    if (!latestRound) {
      throw new Error("Could not retrieve active Spor Toto round from webapi.sportoto.gov.tr");
    }
    if (previous && Date.parse(latestRound.roundCloseDate) < Date.parse(previous.round.closesAt)) {
      throw new Error('Spor Toto returned an older round than the saved snapshot');
    }

    console.log(`✅ Active Round: ${latestRound.name} (Round Close: ${latestRound.roundCloseDate}, ID: ${latestRound.id})`);

    // 2. Fetch the 15 matches for this round
    console.log("2. Fetching the official 15 matches for this round...");
    const matchesRes = await axios.get(`https://webapi.sportoto.gov.tr/api/GameMatch/GetGameMatches/?gameRoundId=${latestRound.id}`, { httpsAgent, timeout: 8000 });
    const matchesList = matchesRes.data.object || [];

    if (matchesList.length !== 15) {
      throw new Error("Expected exactly 15 matches for the active round.");
    }

    console.log(`✅ Found ${matchesList.length} matches.`);

    let fixtures = matchesList.map((item, index) => normalizeFixture(item, latestRound.id, index + 1));

    // Update FIXTURES_DATA in data/sportoto_data.js
    let dataContent = fs.readFileSync(dataFile, 'utf8');
    const newFixturesStr = `const FIXTURES_DATA = [\n` + 
      fixtures.map(f => `  ${JSON.stringify(f)}`).join(',\n') +
      `\n];`;

    dataContent = dataContent.replace(/const FIXTURES_DATA = \[[\s\S]*?\];/, newFixturesStr);
    fs.writeFileSync(dataFile, dataContent, 'utf8');
    console.log(`✅ Updated FIXTURES_DATA in data/sportoto_data.js`);

    // 5. Update index.html round badge
    if (fs.existsSync(indexHtmlFile)) {
      let indexContent = fs.readFileSync(indexHtmlFile, 'utf8');
      const closeDate = new Date(latestRound.roundCloseDate);
      const closeFormatted = `${closeDate.getDate()}.${closeDate.getMonth() + 1}.${closeDate.getFullYear()}`;
      indexContent = indexContent.replace(/<div class="section-tag">.*?<\/div>/, `<div class="section-tag">${latestRound.name.toUpperCase()} • ${closeFormatted}</div>`);
      fs.writeFileSync(indexHtmlFile, indexContent, 'utf8');
      console.log(`✅ Updated index.html round header tag to: ${latestRound.name}`);
    }

    // 6. Automatically run auto_stats_update.js to refresh live ESPN ratings
    console.log("3. Refreshing league standings from ESPN...");
    const sources = await require('./auto_stats_update.js').updateStats(path.join(directory, 'data'));
    delete require.cache[require.resolve(dataFile)];
    const refreshedTeams=require(dataFile).TEAMS_DATA;
    fixtures=await resolveKickoffs(fixtures,refreshedTeams);
    const resolvedFixtures=`const FIXTURES_DATA = [\n${fixtures.map(f=>'  '+JSON.stringify(f)).join(',\n')}\n];`;
    fs.writeFileSync(dataFile,fs.readFileSync(dataFile,'utf8').replace(/const FIXTURES_DATA = \[[\s\S]*?\];/,resolvedFixtures),'utf8');
    sources.push({source:'sportoto',status:'ok',fetchedAt:new Date().toISOString()});
    if(fixtures.some(f=>f.kickoffSource?.provider==='uefa'))sources.push({source:'uefa:nations-kickoffs',status:'ok',fetchedAt:new Date().toISOString(),matched:fixtures.filter(f=>f.timezoneStatus==='independently-matched-utc').length});
    for(const league of new Set(fixtures.filter(f=>f.kickoffSource?.provider==='espn').map(f=>f.kickoffSource.league)))sources.push({source:'espn:'+league+':kickoffs',status:'ok',fetchedAt:new Date().toISOString(),matched:fixtures.filter(f=>f.kickoffSource?.league===league&&f.kickoff).length});

    // 7. Pull live odds and update impliedProb in sportoto_data.js
    console.log("4. Fetching live odds from open API...");
    sources.push(await updateLiveOdds(dataFile));

    // 8. Auto-backtest & tune model hyperparameters
    console.log("5. Running model backtest and hyperparameter tuning...");
    await runAutoTune(dataFile, tuneResultFile);
    const {publishLiveData}=require('./publish_live_data');
    const round={id:latestRound.id,name:latestRound.name,closesAt:latestRound.roundCloseDate};
    const dataDirectory=path.join(directory,'data');
    let published=publishLiveData(round,new Date().toISOString(),dataDirectory);
    const records = require('./evaluation_records');
    const evaluationDirectory = path.join(directory, 'data', 'evaluation');
    const capturedAt=new Date().toISOString();
    const {recordPaired}=require('./paired_records');
    const comparison=JSON.parse(fs.readFileSync(path.join(dataDirectory,'baseline_comparison.json'),'utf8'));
    const challenger=JSON.parse(fs.readFileSync(path.join(dataDirectory,'prospective_experiment.json'),'utf8'));
    const trainingFile=path.join(evaluationDirectory,'training.json');
    const priorTraining=fs.existsSync(trainingFile)?JSON.parse(fs.readFileSync(trainingFile,'utf8')):{};
    const pending=priorTraining.protocol;
    for(const config of [challenger,comparison,...(pending?[pending]:[])]) {
      const pairedDirectory=path.join(evaluationDirectory,'paired',config.experimentId);
      console.log(`Paired records (${config.experimentId}):`,recordPaired(published,config,pairedDirectory,capturedAt));
    }
    const rounds=new Map();
    const requestRecordedRound=async roundId=>{
      const url='https://webapi.sportoto.gov.tr/api/GameMatch/GetGameMatches/?gameRoundId='+encodeURIComponent(roundId);
      const request=()=>axios.get(url,{httpsAgent,timeout:8000});
      try {
        return (await request()).data.object;
      } catch(error) {
        if(!['ECONNABORTED','ETIMEDOUT','ECONNRESET'].includes(error.code))throw error;
        return (await request()).data.object;
      }
    };
    const fetchRecordedRound=async roundId=>{
      if(!rounds.has(roundId))rounds.set(roundId,requestRecordedRound(roundId));
      return rounds.get(roundId);
    };
    const pairedRoot=path.join(evaluationDirectory,'paired');
    const pairedDirectories=fs.readdirSync(pairedRoot,{withFileTypes:true}).filter(entry=>entry.isDirectory()&&fs.existsSync(path.join(pairedRoot,entry.name,'protocol.json'))).map(entry=>path.join(pairedRoot,entry.name));
    for(const target of [evaluationDirectory,...pairedDirectories])await records.refreshRecordedResults(fetchRecordedRound,latestRound.id,target,new Date().toISOString(),items=>resolveKickoffs(items,refreshedTeams));
    const pairedStatus=[];
    const {evaluatePaired}=require('./evaluate_paired');
    const {selectModel}=require('./model_selection');
    let pendingTrial;
    for(const target of pairedDirectories) {
      const report=evaluatePaired(target);
      fs.writeFileSync(path.join(target,'report.json'),JSON.stringify(report,null,2)+'\n');
      const status=JSON.parse(fs.readFileSync(path.join(target,'status.json'),'utf8'));
      pairedStatus.push({experimentId:report.experimentId,captured:report.totalForecasts,settled:report.evaluated,paused:status.paused,releaseEligible:report.release.eligible});
      const selectionProtocol=[pending,comparison].find(config=>config?.experimentId===report.experimentId);
      if(report.experimentId===pending?.experimentId)pendingTrial={report,status};
      if(selectionProtocol&&!status.paused) {
        const next=selectModel(published.model,selectionProtocol,report);
        if(next) {
          const switchedAt=new Date().toISOString();
          records.writeOnce(path.join(evaluationDirectory,'model_switches',records.digest({switchedAt,dataHash:report.dataHash})+'.json'),
            {switchedAt,experimentId:report.experimentId,dataHash:report.dataHash,previous:published.model,active:next});
          fs.writeFileSync(path.join(dataDirectory,'active_model.json'),JSON.stringify(next,null,2)+'\n');
          console.log('Active model switched:',published.model.version,'→',next.version);
          published=publishLiveData(round,switchedAt,dataDirectory);
        }
      }
    }
    if(fs.existsSync(indexHtmlFile))fs.writeFileSync(indexHtmlFile,require('./browser_model').embedBrowserModel(fs.readFileSync(indexHtmlFile,'utf8'),published.model));
    console.log('Evaluation records:',records.recordEvaluation(published,evaluationDirectory,new Date().toISOString()));
    const trainingSamples=[];
    const evaluation=require('./evaluate_records').evaluateRecords(evaluationDirectory,sample=>trainingSamples.push(sample));
    fs.writeFileSync(path.join(evaluationDirectory,'report.json'),JSON.stringify(evaluation,null,2)+'\n');
    let training;
    const trialReport=pendingTrial?.report;
    const trialLimit=trialReport&&Math.ceil(trialReport.sampleProgress.requiredSettled*1.5);
    if(pendingTrial&&!pendingTrial.status.paused&&published.model.version===pending.incumbent.version&&trialReport.evaluated<trialLimit) {
      training={...priorTraining,prospective:{captured:trialReport.totalForecasts,settled:trialReport.evaluated,maxSettled:trialLimit}};
    } else {
      training=require('./automatic_training').trainChallenger(trainingSamples,published.model,comparison,priorTraining.lastAttempt);
      if(pendingTrial)training.previousTrial={experimentId:pending.experimentId,captured:trialReport.totalForecasts,settled:trialReport.evaluated,
        outcome:published.model.version===pending.candidate.version?'promoted':pendingTrial.status.paused||'trial-ended'};
      if(training.protocol) {
        const target=path.join(pairedRoot,training.protocol.experimentId);
        const status=recordPaired(published,training.protocol,target);
        const report=evaluatePaired(target);
        fs.writeFileSync(path.join(target,'report.json'),JSON.stringify(report,null,2)+'\n');
        training.prospective={captured:report.totalForecasts,settled:report.evaluated,maxSettled:Math.ceil(report.sampleProgress.requiredSettled*1.5)};
        pairedStatus.push({experimentId:report.experimentId,captured:report.totalForecasts,settled:report.evaluated,paused:status.paused,releaseEligible:report.release.eligible});
      }
    }
    fs.writeFileSync(trainingFile,JSON.stringify({...training,checkedAt:new Date().toISOString(),activeModel:published.model.version},null,2)+'\n');
    const health=require('./health_report').healthReport(published,previous,sources);
    health.pairedExperiments=pairedStatus;
    health.training={phase:training.phase,experimentId:training.protocol?.experimentId||null,prospective:training.prospective||null};
    if(pairedStatus.some(s=>s.paused)){health.warnings.push('prospective-experiment-paused');health.status='degraded';}
    fs.writeFileSync(path.join(directory,'data','health.json'),JSON.stringify(health,null,2)+'\n');

  } catch (err) {
    console.error("❌ Auto Sync failed:", err.message);
    throw err;
  }
}

// ── Live Odds Update ─────────────────────────────────────────────────────────
// Uses The Odds API (free tier) or falls back silently if unavailable.
// Set ODDS_API_KEY env variable to enable. Without it, this step is skipped.
async function updateLiveOdds(dataFile) {
  const apiKey = process.env.ODDS_API_KEY;
  if (!apiKey) {
    console.log("  ℹ️  ODDS_API_KEY not set — skipping live odds update.");
    return {source:'odds',status:'disabled',reason:'ODDS_API_KEY absent'};
  }

  try {
    const httpsAgent = new https.Agent();
    // Turkish Süper Lig odds
    const url = `https://api.the-odds-api.com/v4/sports/soccer_turkey_super_league/odds/?apiKey=${apiKey}&regions=eu&markets=h2h&oddsFormat=decimal`;
    const res = await axios.get(url, { httpsAgent, timeout: 8000 });
    const events = res.data || [];

    let dataContent = fs.readFileSync(dataFile, 'utf8');
    let updatedCount = 0;

    for (const ev of events) {
      const homeCode = getCode(ev.home_team);
      const awayCode = getCode(ev.away_team);
      if (!homeCode || !awayCode) continue;

      // Average odds across bookmakers
      let homeOddsSum = 0, awayOddsSum = 0, drawOddsSum = 0, count = 0;
      for (const bm of ev.bookmakers || []) {
        const h2h = (bm.markets || []).find(m => m.key === 'h2h');
        if (!h2h) continue;
        const home = h2h.outcomes.find(o => o.name === ev.home_team);
        const away = h2h.outcomes.find(o => o.name === ev.away_team);
        const draw = h2h.outcomes.find(o => o.name === 'Draw');
        if (home && away && draw) {
          homeOddsSum += home.price; awayOddsSum += away.price; drawOddsSum += draw.price;
          count++;
        }
      }

      if (count === 0) continue;

      // Convert decimal odds to implied probability (normalized to remove overround)
      const pHome = 1 / (homeOddsSum / count);
      const pDraw = 1 / (drawOddsSum  / count);
      const pAway = 1 / (awayOddsSum  / count);
      const total = pHome + pDraw + pAway;
      const impliedHome = (pHome / total).toFixed(4);

      // Patch home team implied prob in sportoto_data.js
      const teamRegex = new RegExp(`("?code"?:\\s*"${homeCode}"[\\s\\S]*?"?impliedProb"?:\\s*)([\\d.]+)`, 'g');
      dataContent = dataContent.replace(teamRegex, (match, p1) => `${p1}${impliedHome}`);
      updatedCount++;
    }

    if (updatedCount > 0) {
      fs.writeFileSync(dataFile, dataContent);
      console.log(`  ✅ Updated impliedProb for ${updatedCount} teams from live odds.`);
    } else {
      console.log('  ℹ️  No matching teams found in live odds response.');
    }
    return {source:'odds',status:'ok',updatedTeams:updatedCount,fetchedAt:new Date().toISOString()};
  } catch (err) {
    console.log('Optional live odds fetch failed; existing odds retained.');
    return {source:'odds',status:'failed',reason:'request-or-payload-failure'};
  }
}

// ── Auto Backtest & Tune ──────────────────────────────────────────────────────
async function runAutoTune(dataFile, tuneResultFile) {
  try {
    delete require.cache[require.resolve(dataFile)];
    const { TEAMS_DATA } = require(dataFile);
    const { FeatureEngineering } = require('./ml/feature_engineering.js');
    const { PredictionEngine }   = require('./ml/prediction_engine.js');
    const { ModelTuner }         = require('./ml/model_tuner.js');

    const historicalData = require('./data/historical_matches.json');
    const matches = historicalData.matches || [];

    if (matches.length < 20) {
      console.log('  ℹ️  Not enough historical matches for tuning (need ≥20).');
      return;
    }

    console.log(`  Running grid-search on ${matches.length} historical matches...`);
    const tuneResult = ModelTuner.tune(matches, TEAMS_DATA, FeatureEngineering, PredictionEngine);

    // Persist research diagnostics separately; do not promote candidates.
    const output = {
      validationStatus: "unvalidated-diagnostic-only",
      timestamp: new Date().toISOString(),
      evaluatedMatches: tuneResult.baseline?.evaluatedCount || 0,
      gridIterations: tuneResult.iterations,
      baseline: {
        accuracy: tuneResult.baseline?.overallAccuracy,
        brierScore: tuneResult.baseline?.brierScore,
        logLoss: tuneResult.baseline?.logLoss
      },
      optimized: {
        accuracy: tuneResult.optimized?.overallAccuracy,
        brierScore: tuneResult.optimized?.brierScore,
        logLoss: tuneResult.optimized?.logLoss
      },
      bestParams: tuneResult.bestParams,
      improvementPct: tuneResult.improvementPct
    };

    fs.writeFileSync(tuneResultFile, JSON.stringify(output, null, 2));
    console.log(`  ✅ Tuning complete. Accuracy: ${tuneResult.baseline?.overallAccuracy}% → ${tuneResult.optimized?.overallAccuracy}% (+${tuneResult.improvementPct}pp)`);
    console.log(`  📐 Best params: ${JSON.stringify(tuneResult.bestParams)}`);

  } catch (err) {
    console.log(`  ⚠️  Auto-tune failed (non-fatal): ${err.message}`);
  }
}

async function autoSync() {
  try {
    const result=await require('./sync_transaction').syncTransaction(__dirname, syncInto);
    const failure=path.join(__dirname,'data','sync_failure.json');
    if(fs.existsSync(failure))fs.unlinkSync(failure);
    return result;
  } catch(error) {
    fs.writeFileSync(path.join(__dirname,'data','sync_failure.json'),JSON.stringify({failedAt:new Date().toISOString(),status:'failed',message:'Sync failed; inspect runner logs. Last committed snapshot retained unless recovery journal is present.'},null,2)+'\n');
    throw error;
  }
}
if (require.main === module) autoSync().catch(() => {process.exitCode = 1;});

module.exports = { autoSync, syncInto, getCode };
