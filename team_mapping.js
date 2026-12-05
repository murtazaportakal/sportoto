const teamMap = {
  // Turkish Super Lig & 1. Lig
  'galatasaray': 'GAL', 'fenerbahce': 'FEN', 'besiktas': 'BJK',
  'trabzonspor': 'TRA', 'basaksehir': 'IBFK', 'adana demirspor': 'ADS',
  'antalyaspor': 'ANT', 'kasimpasa': 'KAS', 'alanyaspor': 'ALA',
  'kayserispor': 'KAY', 'sivasspor': 'SIV', 'konyaspor': 'KON',
  'ankaragucu': 'ANK', 'hatayspor': 'HAT', 'karagumruk': 'FKG',
  'gaziantep': 'GAZ', 'samsunspor': 'SAM', 'rizespor': 'RIZ',
  'pendikspor': 'PEN', 'istanbulspor': 'IST', 'goztepe': 'GOZ',
  'amed': 'AME', 'genclerbirligi': 'GEN', 'erzurum': 'ERZ', 'erzurumspor': 'ERZ',
  'kocaelispor': 'KOC', 'eyupspor': 'EYU', 'corum': 'COR', 'bodrum': 'BOD', 'bodrumspor': 'BOD',

  // European Teams
  'everton': 'EVE', 'chelsea': 'CHE', 'brentford': 'BRE',
  'liverpool': 'LIV', 'manchester city': 'MCI', 'man city': 'MCI',
  'crystal palace': 'CRY', 'hull city': 'HUL', 'nottingham forest': 'NFO', "nott'm forest": 'NFO',
  'sunderland': 'SUN', 'leeds united': 'LEE', 'bournemouth': 'BOU', 'brighton': 'BHA',
  'arsenal': 'ARS', 'manchester united': 'MUN', 'tottenham': 'TOT', 'newcastle': 'NEW', 'newcastle united': 'NEW',
  'real betis': 'BET', 'betis': 'BET', 'barcelona': 'BAR',
  'real madrid': 'RMA', 'sevilla': 'SEV', 'villarreal': 'VIL', 'real sociedad': 'RSO', 'sociedad': 'RSO',
  'inter milan': 'INT', 'ac milan': 'MIL', 'milan': 'MIL', 'atalanta': 'ATA', 'juventus': 'JUV', 'internazionale': 'INT',
  'lazio': 'LAZ', 'inter': 'INT', 'roma': 'ROM', 'como': 'COM', 'genoa': 'GENOA', 'cremonese': 'CRE',
  'bayern': 'BAY', 'leipzig': 'RBL', 'frankfurt': 'EIN', 'augsburg': 'AUG', 'schalke': 'S04', 'schalke 04': 'S04',
  'dortmund': 'BVB', 'borussia dortmund': 'BVB', 'hertha': 'BSC',
  'freiburg': 'SCF', 'sc freiburg': 'SCF',
  'bayer leverkusen': 'B04', 'leverkusen': 'B04',
  'monaco': 'ASM', 'as monaco': 'ASM',
  'lille': 'LIL',
  'marsilya': 'MAR', 'marseille': 'MAR', 'olympique marseille': 'MAR',
  'nice': 'NIC', 'ogc nice': 'NIC',
  'paris': 'PSG', 'psg': 'PSG',
  'lyon': 'LYO', 'olympique lyon': 'LYO',
  'napoli': 'NAP', 'stuttgart': 'VFB', 'werder bremen': 'SVW', 'aston villa': 'AVL', 'valencia': 'VAL', 'atletico madrid': 'ATM',
  // UEFA European Cup Clubs
  'bodo glimt': 'GLI', 'bodo': 'GLI', 'glimt': 'GLI',
  'lask': 'LASK', 'lask linz': 'LASK',
  'feyenoord': 'FEY', 'feyenoord rotterdam': 'FEY',
  'porto': 'FCP', 'fc porto': 'FCP',
  'lens': 'RCL',
  'psv': 'PSV', 'psv eindhoven': 'PSV',
  'viking': 'VIK', 'viking fk': 'VIK',
  'club brugge': 'BRU', 'brugge': 'BRU',
  'shakhtar': 'SHK', 'shakhtar donetsk': 'SHK',
  'sporting': 'SCP', 'sporting lizbon': 'SCP', 'sporting cp': 'SCP',
  'hapoel': 'HBS', 'hapoel beer sheva': 'HBS', 'hapoel be er': 'HBS', 'hapoel beer': 'HBS',
  'cska': 'CSK', 'cska sofya': 'CSK', 'cska sofia': 'CSK',
  'aek athens': 'AEK', 'aek': 'AEK',
  'jablonec': 'JAB', 'fk jablonec': 'JAB'
};

function normalizeName(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[/'\.\-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getCode(name) {
  const national = require('./national_teams').nationalCode(name);
  if(national) return national;
  const clean = normalizeName(name);

  // Match whole words only; unknown names must never resolve to unrelated teams.
  for (const [key, code] of Object.entries(teamMap).sort((a, b) => b[0].length - a[0].length)) {
    if ((' ' + clean + ' ').includes(' ' + normalizeName(key) + ' ')) return code;
  }

  return null;
}


module.exports = { getCode };
