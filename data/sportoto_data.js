const TEAMS_DATA = [
  {
    "name": "Galatasaray",
    "code": "GAL",
    "eloRating": 1799,
    "impliedProb": 0.25,
    "squadDepth": 9,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.8,
      "defensive": 0.7,
      "possession": 0.7,
      "transition": 0.75
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 2.31,
      "goalsAgainst": 1.31
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.9,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 32,
      "goalsFor": 30,
      "goalsAgainst": 17,
      "goalDifference": 13,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "432"
    }
  },
  {
    "name": "Fenerbahçe",
    "code": "FEN",
    "eloRating": 1736,
    "impliedProb": 0.24,
    "squadDepth": 9,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.85,
      "defensive": 0.65,
      "possession": 0.65,
      "transition": 0.8
    },
    "managerExpScore": 9,
    "recentForm": {
      "goalsFor": 2.62,
      "goalsAgainst": 0.92
    },
    "starDependency": 0.35,
    "homeAdvantage": 0.9,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 23,
      "goalsFor": 34,
      "goalsAgainst": 12,
      "goalDifference": 22,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "436"
    }
  },
  {
    "name": "Beşiktaş",
    "code": "BJK",
    "eloRating": 1727,
    "impliedProb": 0.15,
    "squadDepth": 7,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.6,
      "possession": 0.6,
      "transition": 0.65
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 2.15,
      "goalsAgainst": 1.15
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.85,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 3,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 26,
      "goalsFor": 28,
      "goalsAgainst": 15,
      "goalDifference": 13,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "1895"
    }
  },
  {
    "name": "Trabzonspor",
    "code": "TRA",
    "eloRating": 1822,
    "impliedProb": 0.1,
    "squadDepth": 7,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.65,
      "defensive": 0.65,
      "possession": 0.55,
      "transition": 0.6
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 2.15,
      "goalsAgainst": 0.62
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.85,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 31,
      "goalsFor": 28,
      "goalsAgainst": 8,
      "goalDifference": 20,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "997"
    }
  },
  {
    "name": "Başakşehir",
    "code": "IBFK",
    "eloRating": 1666,
    "impliedProb": 0.08,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.6,
      "defensive": 0.7,
      "possession": 0.65,
      "transition": 0.5
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 2.15,
      "goalsAgainst": 1.54
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 23,
      "goalsFor": 28,
      "goalsAgainst": 20,
      "goalDifference": 8,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "7914"
    }
  },
  {
    "name": "Adana Demirspor",
    "code": "ADS",
    "eloRating": 1520,
    "impliedProb": 0.05,
    "squadDepth": 6,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.65,
      "defensive": 0.5,
      "possession": 0.5,
      "transition": 0.7
    },
    "managerExpScore": 5,
    "recentForm": {
      "goalsFor": 1.6,
      "goalsAgainst": 1.5
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 4
  },
  {
    "name": "Antalyaspor",
    "code": "ANT",
    "eloRating": 1500,
    "impliedProb": 0.03,
    "squadDepth": 6,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.55,
      "defensive": 0.6,
      "possession": 0.5,
      "transition": 0.55
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 1.2,
      "goalsAgainst": 1.2
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2
  },
  {
    "name": "Kasımpaşa",
    "code": "KAS",
    "eloRating": 1656,
    "impliedProb": 0.02,
    "squadDepth": 5,
    "historicalPedigree": 4,
    "tacticalStyle": {
      "offensive": 0.6,
      "defensive": 0.45,
      "possession": 0.45,
      "transition": 0.65
    },
    "managerExpScore": 5,
    "recentForm": {
      "goalsFor": 1.62,
      "goalsAgainst": 1.15
    },
    "starDependency": 0.35,
    "homeAdvantage": 0.5,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 23,
      "goalsFor": 21,
      "goalsAgainst": 15,
      "goalDifference": 6,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "6870"
    }
  },
  {
    "name": "Alanyaspor",
    "code": "ALA",
    "eloRating": 1439,
    "impliedProb": 0.02,
    "squadDepth": 5,
    "historicalPedigree": 4,
    "tacticalStyle": {
      "offensive": 0.55,
      "defensive": 0.55,
      "possession": 0.55,
      "transition": 0.5
    },
    "managerExpScore": 5,
    "recentForm": {
      "goalsFor": 0.85,
      "goalsAgainst": 1.69
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 12,
      "goalsFor": 11,
      "goalsAgainst": 22,
      "goalDifference": -11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "9078"
    }
  },
  {
    "name": "Kayserispor",
    "code": "KAY",
    "eloRating": 1460,
    "impliedProb": 0.02,
    "squadDepth": 5,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.55,
      "possession": 0.45,
      "transition": 0.55
    },
    "managerExpScore": 5,
    "recentForm": {
      "goalsFor": 1.1,
      "goalsAgainst": 1.2
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 3
  },
  {
    "name": "Sivasspor",
    "code": "SIV",
    "eloRating": 1450,
    "impliedProb": 0.02,
    "squadDepth": 5,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.45,
      "defensive": 0.65,
      "possession": 0.4,
      "transition": 0.5
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.1
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1
  },
  {
    "name": "Konyaspor",
    "code": "KON",
    "eloRating": 1437,
    "impliedProb": 0.01,
    "squadDepth": 5,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.45,
      "defensive": 0.6,
      "possession": 0.45,
      "transition": 0.5
    },
    "managerExpScore": 5,
    "recentForm": {
      "goalsFor": 0.77,
      "goalsAgainst": 1.46
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 11,
      "goalsFor": 10,
      "goalsAgainst": 19,
      "goalDifference": -9,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "7648"
    }
  },
  {
    "name": "Ankaragücü",
    "code": "ANK",
    "eloRating": 1430,
    "impliedProb": 0.01,
    "squadDepth": 5,
    "historicalPedigree": 6,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.5,
      "possession": 0.4,
      "transition": 0.6
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.2,
      "goalsAgainst": 1.4
    },
    "starDependency": 0.35,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2
  },
  {
    "name": "Hatayspor",
    "code": "HAT",
    "eloRating": 1420,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 3,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.45,
      "possession": 0.45,
      "transition": 0.55
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.1,
      "goalsAgainst": 1.5
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 3
  },
  {
    "name": "Fatih Karagümrük",
    "code": "FKG",
    "eloRating": 1410,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 3,
    "tacticalStyle": {
      "offensive": 0.55,
      "defensive": 0.4,
      "possession": 0.5,
      "transition": 0.5
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.3,
      "goalsAgainst": 1.6
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.4,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1
  },
  {
    "name": "Gaziantep FK",
    "code": "GAZ",
    "eloRating": 1386,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 4,
    "tacticalStyle": {
      "offensive": 0.4,
      "defensive": 0.55,
      "possession": 0.4,
      "transition": 0.45
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 0.77,
      "goalsAgainst": 1.69
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 8,
      "goalsFor": 10,
      "goalsAgainst": 22,
      "goalDifference": -12,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "20070"
    }
  },
  {
    "name": "Samsunspor",
    "code": "SAM",
    "eloRating": 1400,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.45,
      "defensive": 0.5,
      "possession": 0.45,
      "transition": 0.5
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.15,
      "goalsAgainst": 2.23
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 10,
      "goalsFor": 15,
      "goalsAgainst": 29,
      "goalDifference": -14,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "11429"
    }
  },
  {
    "name": "Rizespor",
    "code": "RIZ",
    "eloRating": 1590,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 4,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.45,
      "possession": 0.4,
      "transition": 0.55
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.38,
      "goalsAgainst": 1.38
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 20,
      "goalsFor": 18,
      "goalsAgainst": 18,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "7656"
    }
  },
  {
    "name": "Pendikspor",
    "code": "PEN",
    "eloRating": 1350,
    "impliedProb": 0.005,
    "squadDepth": 3,
    "historicalPedigree": 1,
    "tacticalStyle": {
      "offensive": 0.4,
      "defensive": 0.4,
      "possession": 0.4,
      "transition": 0.4
    },
    "managerExpScore": 3,
    "recentForm": {
      "goalsFor": 0.8,
      "goalsAgainst": 1.8
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.5,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1
  },
  {
    "name": "İstanbulspor",
    "code": "IST",
    "eloRating": 1330,
    "impliedProb": 0.005,
    "squadDepth": 3,
    "historicalPedigree": 3,
    "tacticalStyle": {
      "offensive": 0.35,
      "defensive": 0.4,
      "possession": 0.35,
      "transition": 0.4
    },
    "managerExpScore": 3,
    "recentForm": {
      "goalsFor": 0.7,
      "goalsAgainst": 2
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.4,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2
  },
  {
    "name": "Göztepe",
    "code": "GOZ",
    "eloRating": 1581,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.5,
      "possession": 0.5,
      "transition": 0.5
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.77,
      "goalsAgainst": 1.54
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 18,
      "goalsFor": 23,
      "goalsAgainst": 20,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "789"
    }
  },
  {
    "name": "Real Madrid",
    "code": "RMA",
    "eloRating": 2107,
    "impliedProb": 0.3,
    "squadDepth": 10,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.9,
      "defensive": 0.8,
      "possession": 0.85,
      "transition": 0.95
    },
    "managerExpScore": 10,
    "recentForm": {
      "goalsFor": 2.53,
      "goalsAgainst": 0.87
    },
    "starDependency": 0.2,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 15,
      "points": 36,
      "goalsFor": 38,
      "goalsAgainst": 13,
      "goalDifference": 25,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "86"
    }
  },
  {
    "name": "Barcelona",
    "code": "BAR",
    "eloRating": 2259,
    "impliedProb": 0.25,
    "squadDepth": 9,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.85,
      "defensive": 0.75,
      "possession": 0.9,
      "transition": 0.8
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 3.87,
      "goalsAgainst": 1.13
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 3,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 15,
      "points": 42,
      "goalsFor": 58,
      "goalsAgainst": 17,
      "goalDifference": 41,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "83"
    }
  },
  {
    "name": "Manchester City",
    "code": "MCI",
    "eloRating": 1912,
    "impliedProb": 0.35,
    "squadDepth": 10,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.95,
      "defensive": 0.85,
      "possession": 0.95,
      "transition": 0.9
    },
    "managerExpScore": 10,
    "recentForm": {
      "goalsFor": 2,
      "goalsAgainst": 1.23
    },
    "starDependency": 0.15,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 26,
      "goalsFor": 26,
      "goalsAgainst": 16,
      "goalDifference": 10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "382"
    }
  },
  {
    "name": "Arsenal",
    "code": "ARS",
    "eloRating": 1960,
    "impliedProb": 0.2,
    "squadDepth": 8,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.85,
      "defensive": 0.85,
      "possession": 0.85,
      "transition": 0.85
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.54,
      "goalsAgainst": 0.77
    },
    "starDependency": 0.2,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 30,
      "goalsFor": 20,
      "goalsAgainst": 10,
      "goalDifference": 10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "359"
    }
  },
  {
    "name": "Liverpool",
    "code": "LIV",
    "eloRating": 1895,
    "impliedProb": 0.22,
    "squadDepth": 8,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.9,
      "defensive": 0.8,
      "possession": 0.8,
      "transition": 0.9
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.62,
      "goalsAgainst": 0.92
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 25,
      "goalsFor": 21,
      "goalsAgainst": 12,
      "goalDifference": 9,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "364"
    }
  },
  {
    "name": "Bayern Munich",
    "code": "BAY",
    "eloRating": 1926,
    "impliedProb": 0.28,
    "squadDepth": 9,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.95,
      "defensive": 0.8,
      "possession": 0.9,
      "transition": 0.85
    },
    "managerExpScore": 9,
    "recentForm": {
      "goalsFor": 2.73,
      "goalsAgainst": 0.91
    },
    "starDependency": 0.2,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 23,
      "goalsFor": 30,
      "goalsAgainst": 10,
      "goalDifference": 20,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "132"
    }
  },
  {
    "name": "Inter",
    "code": "INT",
    "eloRating": 2029,
    "impliedProb": 0.18,
    "squadDepth": 8,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.8,
      "defensive": 0.9,
      "possession": 0.75,
      "transition": 0.8
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 2.77,
      "goalsAgainst": 1.31
    },
    "starDependency": 0.2,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 32,
      "goalsFor": 36,
      "goalsAgainst": 17,
      "goalDifference": 19,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "110"
    }
  },
  {
    "name": "AC Milan",
    "code": "MIL",
    "eloRating": 1985,
    "impliedProb": 0.12,
    "squadDepth": 8,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.8,
      "defensive": 0.75,
      "possession": 0.7,
      "transition": 0.85
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 2.23,
      "goalsAgainst": 1.08
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 30,
      "goalsFor": 29,
      "goalsAgainst": 14,
      "goalDifference": 15,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "103"
    }
  },
  {
    "name": "Juventus",
    "code": "JUV",
    "eloRating": 1822,
    "impliedProb": 0.15,
    "squadDepth": 8,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.75,
      "defensive": 0.85,
      "possession": 0.7,
      "transition": 0.75
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.46,
      "goalsAgainst": 1.15
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 21,
      "goalsFor": 19,
      "goalsAgainst": 15,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "111"
    }
  },
  {
    "name": "Gençlerbirliği",
    "code": "GEN",
    "eloRating": 1468,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.45,
      "defensive": 0.5,
      "possession": 0.45,
      "transition": 0.5
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.08,
      "goalsAgainst": 1.85
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 14,
      "goalsFor": 14,
      "goalsAgainst": 24,
      "goalDifference": -10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "996"
    }
  },
  {
    "name": "Amed SK",
    "code": "AME",
    "eloRating": 1722,
    "impliedProb": 0.01,
    "squadDepth": 3,
    "historicalPedigree": 2,
    "tacticalStyle": {
      "offensive": 0.4,
      "defensive": 0.5,
      "possession": 0.4,
      "transition": 0.4
    },
    "managerExpScore": 3,
    "recentForm": {
      "goalsFor": 2.31,
      "goalsAgainst": 1.38
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 26,
      "goalsFor": 30,
      "goalsAgainst": 18,
      "goalDifference": 12,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "132335"
    }
  },
  {
    "name": "Erzurumspor FK",
    "code": "ERZ",
    "eloRating": 1463,
    "impliedProb": 0.01,
    "squadDepth": 3,
    "historicalPedigree": 3,
    "tacticalStyle": {
      "offensive": 0.4,
      "defensive": 0.55,
      "possession": 0.4,
      "transition": 0.45
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 0.77,
      "goalsAgainst": 1.62
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.2,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 14,
      "goalsFor": 10,
      "goalsAgainst": 21,
      "goalDifference": -11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "19267"
    }
  },
  {
    "name": "Kocaelispor",
    "code": "KOC",
    "eloRating": 1651,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.45,
      "possession": 0.45,
      "transition": 0.55
    },
    "managerExpScore": 5,
    "recentForm": {
      "goalsFor": 1.23,
      "goalsAgainst": 0.85
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 23,
      "goalsFor": 16,
      "goalsAgainst": 11,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "995"
    }
  },
  {
    "name": "Eyüpspor",
    "code": "EYU",
    "eloRating": 1226,
    "impliedProb": 0.02,
    "squadDepth": 5,
    "historicalPedigree": 2,
    "tacticalStyle": {
      "offensive": 0.6,
      "defensive": 0.5,
      "possession": 0.55,
      "transition": 0.6
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 0.31,
      "goalsAgainst": 2.77
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 3,
      "goalsFor": 4,
      "goalsAgainst": 36,
      "goalDifference": -32,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "20729"
    }
  },
  {
    "name": "Çorum FK",
    "code": "COR",
    "eloRating": 1527,
    "impliedProb": 0.01,
    "squadDepth": 4,
    "historicalPedigree": 2,
    "tacticalStyle": {
      "offensive": 0.45,
      "defensive": 0.45,
      "possession": 0.45,
      "transition": 0.5
    },
    "managerExpScore": 4,
    "recentForm": {
      "goalsFor": 1.77,
      "goalsAgainst": 2
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings",
      "season": "2026-27 Turkish Super Lig",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 16,
      "goalsFor": 23,
      "goalsAgainst": 26,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "132334"
    }
  },
  {
    "name": "Augsburg",
    "code": "AUG",
    "eloRating": 1760,
    "impliedProb": 0.1,
    "squadDepth": 6,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.5,
      "defensive": 0.6,
      "possession": 0.45,
      "transition": 0.6
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 2.45,
      "goalsAgainst": 1.91
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 15,
      "goalsFor": 27,
      "goalsAgainst": 21,
      "goalDifference": 6,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "3841"
    }
  },
  {
    "name": "RB Leipzig",
    "code": "RBL",
    "eloRating": 1904,
    "impliedProb": 0.15,
    "squadDepth": 8,
    "historicalPedigree": 6,
    "tacticalStyle": {
      "offensive": 0.8,
      "defensive": 0.7,
      "possession": 0.7,
      "transition": 0.9
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 3.09,
      "goalsAgainst": 1.45
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 22,
      "goalsFor": 34,
      "goalsAgainst": 16,
      "goalDifference": 18,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "11420"
    }
  },
  {
    "name": "Eintracht Frankfurt",
    "code": "EIN",
    "eloRating": 1722,
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.6,
      "possession": 0.6,
      "transition": 0.8
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.64,
      "goalsAgainst": 2
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 16,
      "goalsFor": 18,
      "goalsAgainst": 22,
      "goalDifference": -4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "125"
    }
  },
  {
    "name": "Manchester United",
    "code": "MUN",
    "eloRating": 1576,
    "impliedProb": 0.15,
    "squadDepth": 9,
    "historicalPedigree": 10,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.65,
      "transition": 0.75
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.15,
      "goalsAgainst": 2.23
    },
    "starDependency": 0.4,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 3,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 8,
      "goalsFor": 15,
      "goalsAgainst": 29,
      "goalDifference": -14,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "360"
    }
  },
  {
    "name": "Tottenham Hotspur",
    "code": "TOT",
    "eloRating": 1781,
    "impliedProb": 0.15,
    "squadDepth": 8,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.85,
      "defensive": 0.6,
      "possession": 0.7,
      "transition": 0.8
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.17,
      "goalsAgainst": 0.92
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 18,
      "goalsFor": 14,
      "goalsAgainst": 11,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "367"
    }
  },
  {
    "name": "Villarreal",
    "code": "VIL",
    "eloRating": 1776,
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.65,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.5,
      "goalsAgainst": 1.36
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 14,
      "points": 18,
      "goalsFor": 21,
      "goalsAgainst": 19,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "102"
    }
  },
  {
    "name": "Como",
    "code": "COM",
    "eloRating": 1963,
    "impliedProb": 0.08,
    "squadDepth": 6,
    "historicalPedigree": 4,
    "tacticalStyle": {
      "offensive": 0.6,
      "defensive": 0.5,
      "possession": 0.55,
      "transition": 0.6
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 1.77,
      "goalsAgainst": 0.77
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.6,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 29,
      "goalsFor": 23,
      "goalsAgainst": 10,
      "goalDifference": 13,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "2572"
    }
  },
  {
    "name": "Roma",
    "code": "ROM",
    "eloRating": 2091,
    "impliedProb": 0.12,
    "squadDepth": 8,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.7,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 3.08,
      "goalsAgainst": 0.85
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 33,
      "goalsFor": 40,
      "goalsAgainst": 11,
      "goalDifference": 29,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "104"
    }
  },
  {
    "name": "Everton",
    "code": "EVE",
    "eloRating": 1739,
    "impliedProb": 0.1,
    "squadDepth": 6,
    "historicalPedigree": 6,
    "tacticalStyle": {
      "offensive": 0.6,
      "defensive": 0.65,
      "possession": 0.45,
      "transition": 0.65
    },
    "managerExpScore": 6,
    "recentForm": {
      "goalsFor": 1.08,
      "goalsAgainst": 1.31
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 17,
      "goalsFor": 14,
      "goalsAgainst": 17,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "368"
    }
  },
  {
    "name": "Chelsea",
    "code": "CHE",
    "eloRating": 1778,
    "impliedProb": 0.22,
    "squadDepth": 9,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.85,
      "defensive": 0.7,
      "possession": 0.8,
      "transition": 0.8
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.85,
      "goalsAgainst": 1.85
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 19,
      "goalsFor": 24,
      "goalsAgainst": 24,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "363"
    }
  },
  {
    "name": "Brentford",
    "code": "BRE",
    "eloRating": 1867,
    "impliedProb": 0.1,
    "squadDepth": 6,
    "historicalPedigree": 5,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.55,
      "possession": 0.5,
      "transition": 0.75
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.92,
      "goalsAgainst": 0.92
    },
    "starDependency": 0.35,
    "homeAdvantage": 0.7,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 21,
      "goalsFor": 25,
      "goalsAgainst": 12,
      "goalDifference": 13,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "337"
    }
  },
  {
    "name": "Real Betis",
    "code": "BET",
    "eloRating": 1894,
    "impliedProb": 0.15,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.65,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.5,
      "goalsAgainst": 1.21
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 14,
      "points": 27,
      "goalsFor": 21,
      "goalsAgainst": 17,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "244"
    }
  },
  {
    "name": "Sevilla",
    "code": "SEV",
    "eloRating": 1814,
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.65,
      "defensive": 0.6,
      "possession": 0.6,
      "transition": 0.65
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.57,
      "goalsAgainst": 1.57
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 14,
      "points": 22,
      "goalsFor": 22,
      "goalsAgainst": 22,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "243"
    }
  },
  {
    "name": "Atalanta",
    "code": "ATA",
    "eloRating": 1756,
    "impliedProb": 0.15,
    "squadDepth": 8,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.85,
      "defensive": 0.7,
      "possession": 0.75,
      "transition": 0.85
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.77,
      "goalsAgainst": 1.92
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 18,
      "goalsFor": 23,
      "goalsAgainst": 25,
      "goalDifference": -2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "105"
    }
  },
  {
    "name": "Lazio",
    "code": "LAZ",
    "eloRating": 2070,
    "impliedProb": 0.18,
    "squadDepth": 8,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.8,
      "defensive": 0.75,
      "possession": 0.7,
      "transition": 0.75
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 2.31,
      "goalsAgainst": 0.77
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 35,
      "goalsFor": 30,
      "goalsAgainst": 10,
      "goalDifference": 20,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "112"
    }
  },
  {
    "name": "Borussia Dortmund",
    "code": "BVB",
    "eloRating": 1883,
    "impliedProb": 0.18,
    "squadDepth": 8,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.82,
      "defensive": 0.7,
      "possession": 0.75,
      "transition": 0.85
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.64,
      "goalsAgainst": 0.82
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.85,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 24,
      "goalsFor": 18,
      "goalsAgainst": 9,
      "goalDifference": 9,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "124"
    }
  },
  {
    "name": "Monaco",
    "code": "ASM",
    "eloRating": 1810,
    "impliedProb": 0.15,
    "squadDepth": 7,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.78,
      "defensive": 0.68,
      "possession": 0.7,
      "transition": 0.8
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.42,
      "goalsAgainst": 1.08
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 20,
      "goalsFor": 17,
      "goalsAgainst": 13,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "174"
    }
  },
  {
    "name": "Lille",
    "code": "LIL",
    "eloRating": 1827,
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.72,
      "defensive": 0.75,
      "possession": 0.65,
      "transition": 0.75
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.25,
      "goalsAgainst": 0.83
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 21,
      "goalsFor": 15,
      "goalsAgainst": 10,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "166"
    }
  },
  {
    "name": "Paris Saint-Germain",
    "code": "PSG",
    "eloRating": 1876,
    "impliedProb": 0.28,
    "squadDepth": 9,
    "historicalPedigree": 9,
    "tacticalStyle": {
      "offensive": 0.9,
      "defensive": 0.78,
      "possession": 0.88,
      "transition": 0.88
    },
    "managerExpScore": 9,
    "recentForm": {
      "goalsFor": 1.75,
      "goalsAgainst": 0.92
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.85,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 23,
      "goalsFor": 21,
      "goalsAgainst": 11,
      "goalDifference": 10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "6851"
    }
  },
  {
    "name": "Olympique Lyon",
    "code": "LYO",
    "eloRating": 1815,
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.74,
      "defensive": 0.65,
      "possession": 0.68,
      "transition": 0.72
    },
    "managerExpScore": 7,
    "recentForm": {
      "goalsFor": 1.42,
      "goalsAgainst": 1
    },
    "starDependency": 0.3,
    "homeAdvantage": 0.8,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 20,
      "goalsFor": 17,
      "goalsAgainst": 12,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "167"
    }
  },
  {
    "name": "Napoli",
    "code": "NAP",
    "eloRating": 1803,
    "impliedProb": 0.2,
    "squadDepth": 8,
    "historicalPedigree": 8,
    "tacticalStyle": {
      "offensive": 0.82,
      "defensive": 0.8,
      "possession": 0.75,
      "transition": 0.8
    },
    "managerExpScore": 8,
    "recentForm": {
      "goalsFor": 1.46,
      "goalsAgainst": 1.08
    },
    "starDependency": 0.25,
    "homeAdvantage": 0.85,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 1,
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 19,
      "goalsFor": 19,
      "goalsAgainst": 14,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "114"
    }
  },
  {
    "name": "Aston Villa",
    "code": "AVL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1756,
    "recentForm": {
      "goalsFor": 1.38,
      "goalsAgainst": 1.54
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 18,
      "goalsFor": 18,
      "goalsAgainst": 20,
      "goalDifference": -2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "362"
    }
  },
  {
    "name": "Atlético Madrid",
    "code": "ATM",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 2038,
    "recentForm": {
      "goalsFor": 2,
      "goalsAgainst": 0.93
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 15,
      "points": 34,
      "goalsFor": 30,
      "goalsAgainst": 14,
      "goalDifference": 16,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "1068"
    }
  },
  {
    "name": "Valencia",
    "code": "VAL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1651,
    "recentForm": {
      "goalsFor": 0.71,
      "goalsAgainst": 1.5
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 14,
      "points": 13,
      "goalsFor": 10,
      "goalsAgainst": 21,
      "goalDifference": -11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "94"
    }
  },
  {
    "name": "Werder Bremen",
    "code": "SVW",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1808,
    "recentForm": {
      "goalsFor": 2.18,
      "goalsAgainst": 1.64
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 19,
      "goalsFor": 24,
      "goalsAgainst": 18,
      "goalDifference": 6,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "137"
    }
  },
  {
    "name": "VfB Stuttgart",
    "code": "VFB",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1718,
    "recentForm": {
      "goalsFor": 1.55,
      "goalsAgainst": 1.55
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 14,
      "goalsFor": 17,
      "goalsAgainst": 17,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "134"
    }
  },
  {
    "name": "Italy",
    "code": "NAT_ITA",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1995,
    "recentForm": {
      "goalsFor": 2.2,
      "goalsAgainst": 1.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 10,
      "goalsFor": 11,
      "goalsAgainst": 6,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "162",
      "group": "Group A1"
    },
    "teamType": "national"
  },
  {
    "name": "Belgium",
    "code": "NAT_BEL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1968,
    "recentForm": {
      "goalsFor": 1.6,
      "goalsAgainst": 1.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 9,
      "goalsFor": 8,
      "goalsAgainst": 6,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "459",
      "group": "Group A1"
    },
    "teamType": "national"
  },
  {
    "name": "Türkiye",
    "code": "NAT_TUR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1800,
    "recentForm": {
      "goalsFor": 0.6,
      "goalsAgainst": 2.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 0,
      "goalsFor": 3,
      "goalsAgainst": 13,
      "goalDifference": -10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "465",
      "group": "Group A1"
    },
    "teamType": "national"
  },
  {
    "name": "France",
    "code": "NAT_FRA",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1985,
    "recentForm": {
      "goalsFor": 1.6,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 10,
      "goalsFor": 8,
      "goalsAgainst": 5,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "478",
      "group": "Group A1"
    },
    "teamType": "national"
  },
  {
    "name": "Netherlands",
    "code": "NAT_NED",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 2027,
    "recentForm": {
      "goalsFor": 2.8,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 11,
      "goalsFor": 14,
      "goalsAgainst": 5,
      "goalDifference": 9,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "449",
      "group": "Group A2"
    },
    "teamType": "national"
  },
  {
    "name": "Greece",
    "code": "NAT_GRE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1921,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 8,
      "goalsFor": 5,
      "goalsAgainst": 10,
      "goalDifference": -5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "455",
      "group": "Group A2"
    },
    "teamType": "national"
  },
  {
    "name": "Germany",
    "code": "NAT_GER",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1961,
    "recentForm": {
      "goalsFor": 1.2,
      "goalsAgainst": 0.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 8,
      "goalsFor": 6,
      "goalsAgainst": 3,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "481",
      "group": "Group A2"
    },
    "teamType": "national"
  },
  {
    "name": "Serbia",
    "code": "NAT_SRB",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1815,
    "recentForm": {
      "goalsFor": 0.8,
      "goalsAgainst": 2.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 0,
      "goalsFor": 4,
      "goalsAgainst": 11,
      "goalDifference": -7,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "6757",
      "group": "Group A2"
    },
    "teamType": "national"
  },
  {
    "name": "Spain",
    "code": "NAT_ESP",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 2075,
    "recentForm": {
      "goalsFor": 2.8,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 15,
      "goalsFor": 14,
      "goalsAgainst": 5,
      "goalDifference": 9,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "164",
      "group": "Group A3"
    },
    "teamType": "national"
  },
  {
    "name": "England",
    "code": "NAT_ENG",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 2054,
    "recentForm": {
      "goalsFor": 3.2,
      "goalsAgainst": 0.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 12,
      "goalsFor": 16,
      "goalsAgainst": 4,
      "goalDifference": 12,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "448",
      "group": "Group A3"
    },
    "teamType": "national"
  },
  {
    "name": "Czechia",
    "code": "NAT_CZE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1800,
    "recentForm": {
      "goalsFor": 0.4,
      "goalsAgainst": 2.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 0,
      "goalsFor": 2,
      "goalsAgainst": 12,
      "goalDifference": -10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "450",
      "group": "Group A3"
    },
    "teamType": "national"
  },
  {
    "name": "Croatia",
    "code": "NAT_CRO",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1831,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 3.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 3,
      "goalsFor": 5,
      "goalsAgainst": 16,
      "goalDifference": -11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "477",
      "group": "Group A3"
    },
    "teamType": "national"
  },
  {
    "name": "Norway",
    "code": "NAT_NOR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1876,
    "recentForm": {
      "goalsFor": 1.5,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 3,
      "goalsFor": 6,
      "goalsAgainst": 8,
      "goalDifference": -2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "464",
      "group": "Group A4"
    },
    "teamType": "national"
  },
  {
    "name": "Denmark",
    "code": "NAT_DEN",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1922,
    "recentForm": {
      "goalsFor": 1.75,
      "goalsAgainst": 1.75
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 6,
      "goalsFor": 7,
      "goalsAgainst": 7,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "479",
      "group": "Group A4"
    },
    "teamType": "national"
  },
  {
    "name": "Portugal",
    "code": "NAT_POR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 2019,
    "recentForm": {
      "goalsFor": 2.25,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 12,
      "goalsFor": 9,
      "goalsAgainst": 4,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "482",
      "group": "Group A4"
    },
    "teamType": "national"
  },
  {
    "name": "Wales",
    "code": "NAT_WAL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1871,
    "recentForm": {
      "goalsFor": 0.5,
      "goalsAgainst": 1.25
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 3,
      "goalsFor": 2,
      "goalsAgainst": 5,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "578",
      "group": "Group A4"
    },
    "teamType": "national"
  },
  {
    "name": "North Macedonia",
    "code": "NAT_MKD",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1645,
    "recentForm": {
      "goalsFor": 0.2,
      "goalsAgainst": 2.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 0,
      "goalsFor": 1,
      "goalsAgainst": 12,
      "goalDifference": -11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "463",
      "group": "Group B1"
    },
    "teamType": "national"
  },
  {
    "name": "Slovenia",
    "code": "NAT_SVN",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1806,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 0.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 8,
      "goalsFor": 5,
      "goalsAgainst": 3,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "472",
      "group": "Group B1"
    },
    "teamType": "national"
  },
  {
    "name": "Switzerland",
    "code": "NAT_SUI",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1906,
    "recentForm": {
      "goalsFor": 2.2,
      "goalsAgainst": 0.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 13,
      "goalsFor": 11,
      "goalsAgainst": 1,
      "goalDifference": 10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "475",
      "group": "Group B1"
    },
    "teamType": "national"
  },
  {
    "name": "Scotland",
    "code": "NAT_SCO",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1779,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 7,
      "goalsFor": 5,
      "goalsAgainst": 6,
      "goalDifference": -1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "580",
      "group": "Group B1"
    },
    "teamType": "national"
  },
  {
    "name": "Ukraine",
    "code": "NAT_UKR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1733,
    "recentForm": {
      "goalsFor": 0.5,
      "goalsAgainst": 1.25
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 4,
      "goalsFor": 2,
      "goalsAgainst": 5,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "457",
      "group": "Group B2"
    },
    "teamType": "national"
  },
  {
    "name": "Hungary",
    "code": "NAT_HUN",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1789,
    "recentForm": {
      "goalsFor": 0.75,
      "goalsAgainst": 0.5
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 7,
      "goalsFor": 3,
      "goalsAgainst": 2,
      "goalDifference": 1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "480",
      "group": "Group B2"
    },
    "teamType": "national"
  },
  {
    "name": "Georgia",
    "code": "NAT_GEO",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1714,
    "recentForm": {
      "goalsFor": 0,
      "goalsAgainst": 0.5
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 2,
      "goalsFor": 0,
      "goalsAgainst": 2,
      "goalDifference": -2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "584",
      "group": "Group B2"
    },
    "teamType": "national"
  },
  {
    "name": "Northern Ireland",
    "code": "NAT_NIR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1816,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 0
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 8,
      "goalsFor": 4,
      "goalsAgainst": 0,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "586",
      "group": "Group B2"
    },
    "teamType": "national"
  },
  {
    "name": "Israel",
    "code": "NAT_ISR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1699,
    "recentForm": {
      "goalsFor": 0.5,
      "goalsAgainst": 1.75
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 2,
      "goalsFor": 2,
      "goalsAgainst": 7,
      "goalDifference": -5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "461",
      "group": "Group B3"
    },
    "teamType": "national"
  },
  {
    "name": "Austria",
    "code": "NAT_AUT",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1816,
    "recentForm": {
      "goalsFor": 2.25,
      "goalsAgainst": 1.25
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 8,
      "goalsFor": 9,
      "goalsAgainst": 5,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "474",
      "group": "Group B3"
    },
    "teamType": "national"
  },
  {
    "name": "Republic of Ireland",
    "code": "NAT_IRL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1770,
    "recentForm": {
      "goalsFor": 1.5,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 5,
      "goalsFor": 6,
      "goalsAgainst": 4,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "476",
      "group": "Group B3"
    },
    "teamType": "national"
  },
  {
    "name": "Kosovo",
    "code": "NAT_KOS",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1755,
    "recentForm": {
      "goalsFor": 0.75,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 5,
      "goalsFor": 3,
      "goalsAgainst": 4,
      "goalDifference": -1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "18272",
      "group": "Group B3"
    },
    "teamType": "national"
  },
  {
    "name": "Bosnia-Herzegovina",
    "code": "NAT_BIH",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1811,
    "recentForm": {
      "goalsFor": 1.5,
      "goalsAgainst": 0.75
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 8,
      "goalsFor": 6,
      "goalsAgainst": 3,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "452",
      "group": "Group B4"
    },
    "teamType": "national"
  },
  {
    "name": "Sweden",
    "code": "NAT_SWE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1840,
    "recentForm": {
      "goalsFor": 1.75,
      "goalsAgainst": 0.75
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 10,
      "goalsFor": 7,
      "goalsAgainst": 3,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "466",
      "group": "Group B4"
    },
    "teamType": "national"
  },
  {
    "name": "Poland",
    "code": "NAT_POL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1763,
    "recentForm": {
      "goalsFor": 1.75,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 4,
      "goalsFor": 7,
      "goalsAgainst": 4,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "471",
      "group": "Group B4"
    },
    "teamType": "national"
  },
  {
    "name": "Romania",
    "code": "NAT_ROU",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1650,
    "recentForm": {
      "goalsFor": 0.75,
      "goalsAgainst": 3.25
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 0,
      "goalsFor": 3,
      "goalsAgainst": 13,
      "goalDifference": -10,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "473",
      "group": "Group B4"
    },
    "teamType": "national"
  },
  {
    "name": "Finland",
    "code": "NAT_FIN",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1659,
    "recentForm": {
      "goalsFor": 1.8,
      "goalsAgainst": 0.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 7,
      "goalsFor": 9,
      "goalsAgainst": 4,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "458",
      "group": "Group C1"
    },
    "teamType": "national"
  },
  {
    "name": "Belarus",
    "code": "NAT_BLR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1695,
    "recentForm": {
      "goalsFor": 1.4,
      "goalsAgainst": 0.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 10,
      "goalsFor": 7,
      "goalsAgainst": 2,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "583",
      "group": "Group C1"
    },
    "teamType": "national"
  },
  {
    "name": "Albania",
    "code": "NAT_ALB",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1729,
    "recentForm": {
      "goalsFor": 2,
      "goalsAgainst": 0.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 12,
      "goalsFor": 10,
      "goalsAgainst": 3,
      "goalDifference": 7,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "585",
      "group": "Group C1"
    },
    "teamType": "national"
  },
  {
    "name": "San Marino",
    "code": "NAT_SMR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1465,
    "recentForm": {
      "goalsFor": 0.2,
      "goalsAgainst": 3.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 0,
      "goalsFor": 1,
      "goalsAgainst": 18,
      "goalDifference": -17,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "588",
      "group": "Group C1"
    },
    "teamType": "national"
  },
  {
    "name": "Cyprus",
    "code": "NAT_CYP",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1656,
    "recentForm": {
      "goalsFor": 1.2,
      "goalsAgainst": 0.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 8,
      "goalsFor": 6,
      "goalsAgainst": 4,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "445",
      "group": "Group C2"
    },
    "teamType": "national"
  },
  {
    "name": "Latvia",
    "code": "NAT_LVA",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1537,
    "recentForm": {
      "goalsFor": 0.6,
      "goalsAgainst": 1.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 1,
      "goalsFor": 3,
      "goalsAgainst": 8,
      "goalDifference": -5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "456",
      "group": "Group C2"
    },
    "teamType": "national"
  },
  {
    "name": "Armenia",
    "code": "NAT_ARM",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1605,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 5,
      "goalsFor": 5,
      "goalsAgainst": 6,
      "goalDifference": -1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "579",
      "group": "Group C2"
    },
    "teamType": "national"
  },
  {
    "name": "Montenegro",
    "code": "NAT_MNE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1726,
    "recentForm": {
      "goalsFor": 1.8,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 13,
      "goalsFor": 9,
      "goalsAgainst": 5,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "6775",
      "group": "Group C2"
    },
    "teamType": "national"
  },
  {
    "name": "Faroe Islands",
    "code": "NAT_FRO",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1610,
    "recentForm": {
      "goalsFor": 1.4,
      "goalsAgainst": 1.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 5,
      "goalsFor": 7,
      "goalsAgainst": 7,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "447",
      "group": "Group C3"
    },
    "teamType": "national"
  },
  {
    "name": "Slovakia",
    "code": "NAT_SVK",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1717,
    "recentForm": {
      "goalsFor": 2.2,
      "goalsAgainst": 0.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 11,
      "goalsFor": 11,
      "goalsAgainst": 4,
      "goalDifference": 7,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "468",
      "group": "Group C3"
    },
    "teamType": "national"
  },
  {
    "name": "Moldova",
    "code": "NAT_MDA",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1614,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 7,
      "goalsFor": 5,
      "goalsAgainst": 9,
      "goalDifference": -4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "483",
      "group": "Group C3"
    },
    "teamType": "national"
  },
  {
    "name": "Kazakhstan",
    "code": "NAT_KAZ",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1559,
    "recentForm": {
      "goalsFor": 1.2,
      "goalsAgainst": 1.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 2,
      "goalsFor": 6,
      "goalsAgainst": 9,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "2619",
      "group": "Group C3"
    },
    "teamType": "national"
  },
  {
    "name": "Estonia",
    "code": "NAT_EST",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1668,
    "recentForm": {
      "goalsFor": 0.6,
      "goalsAgainst": 0.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 9,
      "goalsFor": 3,
      "goalsAgainst": 1,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "444",
      "group": "Group C4"
    },
    "teamType": "national"
  },
  {
    "name": "Bulgaria",
    "code": "NAT_BUL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1563,
    "recentForm": {
      "goalsFor": 0.6,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 4,
      "goalsFor": 3,
      "goalsAgainst": 10,
      "goalDifference": -7,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "462",
      "group": "Group C4"
    },
    "teamType": "national"
  },
  {
    "name": "Iceland",
    "code": "NAT_ISL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1737,
    "recentForm": {
      "goalsFor": 2.4,
      "goalsAgainst": 0.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 11,
      "goalsFor": 12,
      "goalsAgainst": 1,
      "goalDifference": 11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "470",
      "group": "Group C4"
    },
    "teamType": "national"
  },
  {
    "name": "Luxembourg",
    "code": "NAT_LUX",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1556,
    "recentForm": {
      "goalsFor": 0.4,
      "goalsAgainst": 1.6
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 5,
      "points": 3,
      "goalsFor": 2,
      "goalsAgainst": 8,
      "goalDifference": -6,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "582",
      "group": "Group C4"
    },
    "teamType": "national"
  },
  {
    "name": "Malta",
    "code": "NAT_MLT",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1494,
    "recentForm": {
      "goalsFor": 1.33,
      "goalsAgainst": 0.67
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 3,
      "points": 7,
      "goalsFor": 4,
      "goalsAgainst": 2,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "453",
      "group": "Group D1"
    },
    "teamType": "national"
  },
  {
    "name": "Andorra",
    "code": "NAT_AND",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1448,
    "recentForm": {
      "goalsFor": 0.75,
      "goalsAgainst": 0.75
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 4,
      "goalsFor": 3,
      "goalsAgainst": 3,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "587",
      "group": "Group D1"
    },
    "teamType": "national"
  },
  {
    "name": "Gibraltar",
    "code": "NAT_GIB",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1414,
    "recentForm": {
      "goalsFor": 0.33,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 3,
      "points": 2,
      "goalsFor": 1,
      "goalsAgainst": 3,
      "goalDifference": -2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "16721",
      "group": "Group D1"
    },
    "teamType": "national"
  },
  {
    "name": "Lithuania",
    "code": "NAT_LTU",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1453,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 0.67
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 3,
      "points": 4,
      "goalsFor": 3,
      "goalsAgainst": 2,
      "goalDifference": 1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "460",
      "group": "Group D2"
    },
    "teamType": "national"
  },
  {
    "name": "Azerbaijan",
    "code": "NAT_AZE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1506,
    "recentForm": {
      "goalsFor": 0.75,
      "goalsAgainst": 0.25
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 4,
      "points": 8,
      "goalsFor": 3,
      "goalsAgainst": 1,
      "goalDifference": 2,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "581",
      "group": "Group D2"
    },
    "teamType": "national"
  },
  {
    "name": "Liechtenstein",
    "code": "NAT_LIE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity",
        "eloRating"
      ],
      "estimationMethod": "Generic existing-dataset medians for unavailable inputs; rating is an unvalidated standings heuristic. Nations League tier strengths are not calibrated."
    },
    "eloRating": 1397,
    "recentForm": {
      "goalsFor": 0,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings",
      "season": "2026-27 UEFA Nations League",
      "fetchedAt": "2026-11-14T14:05:13.964Z",
      "gamesPlayed": 3,
      "points": 1,
      "goalsFor": 0,
      "goalsAgainst": 3,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league adjustment; not an official Elo rating",
      "providerTeamId": "589",
      "group": "Group D2"
    },
    "teamType": "national"
  },
  {
    "name": "Newcastle United",
    "code": "NEW",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1773,
    "recentForm": {
      "goalsFor": 1.38,
      "goalsAgainst": 1.46
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 19,
      "goalsFor": 18,
      "goalsAgainst": 19,
      "goalDifference": -1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "361"
    }
  },
  {
    "name": "Schalke 04",
    "code": "S04",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1569,
    "recentForm": {
      "goalsFor": 0.55,
      "goalsAgainst": 1.73
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 7,
      "goalsFor": 6,
      "goalsAgainst": 19,
      "goalDifference": -13,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "133"
    }
  },
  {
    "name": "Lens",
    "code": "RCL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1779,
    "recentForm": {
      "goalsFor": 1.92,
      "goalsAgainst": 1.5
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 17,
      "goalsFor": 23,
      "goalsAgainst": 18,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "175"
    }
  },
  {
    "name": "Club Brugge",
    "code": "BRU",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1663,
    "recentForm": {
      "goalsFor": 2.2,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 9,
      "goalsFor": 11,
      "goalsAgainst": 10,
      "goalDifference": 1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "570"
    }
  },
  {
    "name": "Sporting CP",
    "code": "SCP",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1690,
    "recentForm": {
      "goalsFor": 2,
      "goalsAgainst": 1.2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 10,
      "goalsFor": 10,
      "goalsAgainst": 6,
      "goalDifference": 4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "2250"
    }
  },
  {
    "name": "LASK Linz",
    "code": "LASK",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1622,
    "recentForm": {
      "goalsFor": 2,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 6,
      "goalsFor": 10,
      "goalsAgainst": 10,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "4411"
    }
  },
  {
    "name": "Shakhtar Donetsk",
    "code": "SHK",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1593,
    "recentForm": {
      "goalsFor": 0.8,
      "goalsAgainst": 1
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 4,
      "goalsFor": 4,
      "goalsAgainst": 5,
      "goalDifference": -1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "493"
    }
  },
  {
    "name": "Viking FK",
    "code": "VIK",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1583,
    "recentForm": {
      "goalsFor": 1.8,
      "goalsAgainst": 2.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 4,
      "goalsFor": 9,
      "goalsAgainst": 12,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "510"
    }
  },
  {
    "name": "PSV Eindhoven",
    "code": "PSV",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1573,
    "recentForm": {
      "goalsFor": 0.8,
      "goalsAgainst": 1.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 4,
      "goalsFor": 4,
      "goalsAgainst": 9,
      "goalDifference": -5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "148"
    }
  },
  {
    "name": "Bodo/Glimt",
    "code": "GLI",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1614,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.8
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 7,
      "goalsFor": 5,
      "goalsAgainst": 9,
      "goalDifference": -4,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "2980"
    }
  },
  {
    "name": "FC Porto",
    "code": "FCP",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1622,
    "recentForm": {
      "goalsFor": 1.4,
      "goalsAgainst": 1.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 6,
      "goalsFor": 7,
      "goalsAgainst": 7,
      "goalDifference": 0,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "437"
    }
  },
  {
    "name": "Feyenoord Rotterdam",
    "code": "FEY",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1546,
    "recentForm": {
      "goalsFor": 0.8,
      "goalsAgainst": 2.4
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.champions/standings",
      "season": "2026-27 UEFA Champions League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 3,
      "goalsFor": 4,
      "goalsAgainst": 12,
      "goalDifference": -8,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "142"
    }
  },
  {
    "name": "Hapoel Be'er",
    "code": "HBS",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1522,
    "recentForm": {
      "goalsFor": 0.4,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.europa/standings",
      "season": "2026-27 UEFA Europa League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 5,
      "points": 1,
      "goalsFor": 2,
      "goalsAgainst": 10,
      "goalDifference": -8,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "13083"
    }
  },
  {
    "name": "CSKA Sofia",
    "code": "CSK",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1547,
    "recentForm": {
      "goalsFor": 1.25,
      "goalsAgainst": 2
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/uefa.europa.conf/standings",
      "season": "2026-27 UEFA Conference League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 4,
      "points": 1,
      "goalsFor": 5,
      "goalsAgainst": 8,
      "goalDifference": -3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "10834"
    }
  },
  {
    "name": "Real Sociedad",
    "code": "RSO",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1784,
    "recentForm": {
      "goalsFor": 1.67,
      "goalsAgainst": 2.07
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/esp.1/standings",
      "season": "2026-27 Spanish LALIGA",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 15,
      "points": 22,
      "goalsFor": 25,
      "goalsAgainst": 31,
      "goalDifference": -6,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "89"
    }
  },
  {
    "name": "SC Freiburg",
    "code": "SCF",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1881,
    "recentForm": {
      "goalsFor": 2.09,
      "goalsAgainst": 1.09
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 23,
      "goalsFor": 23,
      "goalsAgainst": 12,
      "goalDifference": 11,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "126"
    }
  },
  {
    "name": "Bayer Leverkusen",
    "code": "B04",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1854,
    "recentForm": {
      "goalsFor": 2.36,
      "goalsAgainst": 1.64
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.1/standings",
      "season": "2026-27 German Bundesliga",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 11,
      "points": 22,
      "goalsFor": 26,
      "goalsAgainst": 18,
      "goalDifference": 8,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "131"
    }
  },
  {
    "name": "Hertha Berlin",
    "code": "BSC",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 2114,
    "recentForm": {
      "goalsFor": 2.54,
      "goalsAgainst": 0.69
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ger.2/standings",
      "season": "2026-27 German Bundesliga 2",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 37,
      "goalsFor": 33,
      "goalsAgainst": 9,
      "goalDifference": 24,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "129"
    }
  },
  {
    "name": "Cremonese",
    "code": "CRE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1771,
    "recentForm": {
      "goalsFor": 1.14,
      "goalsAgainst": 1.07
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.2/standings",
      "season": "2026-27 Italian Serie B",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 14,
      "points": 18,
      "goalsFor": 16,
      "goalsAgainst": 15,
      "goalDifference": 1,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "4050"
    }
  },
  {
    "name": "Brighton & Hove Albion",
    "code": "BHA",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1906,
    "recentForm": {
      "goalsFor": 2,
      "goalsAgainst": 0.77
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 23,
      "goalsFor": 26,
      "goalsAgainst": 10,
      "goalDifference": 16,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "331"
    }
  },
  {
    "name": "AFC Bournemouth",
    "code": "BOU",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1839,
    "recentForm": {
      "goalsFor": 1.54,
      "goalsAgainst": 1.15
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 22,
      "goalsFor": 20,
      "goalsAgainst": 15,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "349"
    }
  },
  {
    "name": "Leeds United",
    "code": "LEE",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1820,
    "recentForm": {
      "goalsFor": 1.31,
      "goalsAgainst": 0.85
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 20,
      "goalsFor": 17,
      "goalsAgainst": 11,
      "goalDifference": 6,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "357"
    }
  },
  {
    "name": "Hull City",
    "code": "HUL",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1781,
    "recentForm": {
      "goalsFor": 1.31,
      "goalsAgainst": 1.08
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 18,
      "goalsFor": 17,
      "goalsAgainst": 14,
      "goalDifference": 3,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "306"
    }
  },
  {
    "name": "Nottingham Forest",
    "code": "NFO",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1681,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.38
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 13,
      "goalsFor": 13,
      "goalsAgainst": 18,
      "goalDifference": -5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "393"
    }
  },
  {
    "name": "Sunderland",
    "code": "SUN",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1598,
    "recentForm": {
      "goalsFor": 0.69,
      "goalsAgainst": 1.62
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 9,
      "goalsFor": 9,
      "goalsAgainst": 21,
      "goalDifference": -12,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "366"
    }
  },
  {
    "name": "Crystal Palace",
    "code": "CRY",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1549,
    "recentForm": {
      "goalsFor": 1.15,
      "goalsAgainst": 2.46
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/eng.1/standings",
      "season": "2026-27 English Premier League",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 7,
      "goalsFor": 15,
      "goalsAgainst": 32,
      "goalDifference": -17,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "384"
    }
  },
  {
    "name": "Genoa",
    "code": "GENOA",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1707,
    "recentForm": {
      "goalsFor": 1,
      "goalsAgainst": 1.54
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/ita.1/standings",
      "season": "2026-27 Italian Serie A",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 13,
      "points": 16,
      "goalsFor": 13,
      "goalsAgainst": 20,
      "goalDifference": -7,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "3263"
    }
  },
  {
    "name": "Marseille",
    "code": "MAR",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1847,
    "recentForm": {
      "goalsFor": 2.17,
      "goalsAgainst": 1.42
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 21,
      "goalsFor": 26,
      "goalsAgainst": 17,
      "goalDifference": 9,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "176"
    }
  },
  {
    "name": "Nice",
    "code": "NIC",
    "impliedProb": 0.12,
    "squadDepth": 7,
    "historicalPedigree": 7,
    "tacticalStyle": {
      "offensive": 0.7,
      "defensive": 0.65,
      "possession": 0.6,
      "transition": 0.7
    },
    "managerExpScore": 7,
    "starDependency": 0.3,
    "homeAdvantage": 0.75,
    "altitudeAdaptation": 0.1,
    "groupDifficulty": 5,
    "injurySeverity": 2,
    "dataQuality": {
      "estimatedFields": [
        "impliedProb",
        "squadDepth",
        "historicalPedigree",
        "tacticalStyle",
        "managerExpScore",
        "starDependency",
        "homeAdvantage",
        "altitudeAdaptation",
        "groupDifficulty",
        "injurySeverity"
      ],
      "estimationMethod": "Median of existing team inputs; not measured team statistics"
    },
    "eloRating": 1815,
    "recentForm": {
      "goalsFor": 1.75,
      "goalsAgainst": 1.33
    },
    "statsSource": {
      "url": "https://site.web.api.espn.com/apis/v2/sports/soccer/fra.1/standings",
      "season": "2026-27 French Ligue 1",
      "fetchedAt": "2026-12-03T17:35:29.263Z",
      "gamesPlayed": 12,
      "points": 20,
      "goalsFor": 21,
      "goalsAgainst": 16,
      "goalDifference": 5,
      "ratingMethod": "1350 + points * 12 + goalDifference * 5 + league/tier adjustment; not an official Elo rating",
      "providerTeamId": "2502"
    }
  }
];

const FIXTURES_DATA = [
  {"id":1,"providerId":"d67b06df-aeda-472e-5241-08def4816f89","roundId":1547,"leagueId":70,"home":"GAL","away":"RIZ","homeName":"Galatasaray","awayName":"Çaykur Rizespor","kickoffRaw":"2026-12-04T20:00:00","kickoff":"2026-12-04T17:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888231","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261204","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-04T17:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":2,"providerId":"daff9e37-7eff-4181-5240-08def4816f89","roundId":1547,"leagueId":70,"home":"KON","away":"GAZ","homeName":"Tümosan Konyaspor","awayName":"Gaziantep FK","kickoffRaw":"2026-12-05T13:30:00","kickoff":"2026-12-05T10:30:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888232","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261205","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-05T10:30Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":3,"providerId":"68bd582b-0cc7-4feb-523e-08def4816f89","roundId":1547,"leagueId":70,"home":"AME","away":"ALA","homeName":"Amed Sportif Faaliyetler","awayName":"Corendon Alanyaspor","kickoffRaw":"2026-12-05T16:00:00","kickoff":"2026-12-05T13:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888365","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261205","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-05T13:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":4,"providerId":"b429109b-e559-4ed9-523d-08def4816f89","roundId":1547,"leagueId":70,"home":"IBFK","away":"FEN","homeName":"İstanbul Başakşehir","awayName":"Fenerbahçe","kickoffRaw":"2026-12-05T19:00:00","kickoff":"2026-12-05T16:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888234","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261205","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-05T16:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":5,"providerId":"e9e9255f-7296-41cf-5243-08def4816f89","roundId":1547,"leagueId":70,"home":"ERZ","away":"KOC","homeName":"Erzurumspor FK","awayName":"Kocaelispor","kickoffRaw":"2026-12-06T13:30:00","kickoff":"2026-12-06T10:30:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888229","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T10:30Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":6,"providerId":"d2d06645-50bc-41bd-5242-08def4816f89","roundId":1547,"leagueId":70,"home":"BJK","away":"SAM","homeName":"Beşiktaş","awayName":"Samsunspor","kickoffRaw":"2026-12-06T16:00:00","kickoff":"2026-12-06T13:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888230","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T13:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":7,"providerId":"5cd6c1b3-f525-44e0-523f-08def4816f89","roundId":1547,"leagueId":70,"home":"GEN","away":"EYU","homeName":"Gençlerbirliği","awayName":"Eyüpspor","kickoffRaw":"2026-12-06T16:00:00","kickoff":"2026-12-06T13:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888233","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T13:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":8,"providerId":"7fe935a1-992a-499d-523b-08def4816f89","roundId":1547,"leagueId":70,"home":"TRA","away":"COR","homeName":"Trabzonspor","awayName":"Arca Çorum FK","kickoffRaw":"2026-12-06T19:00:00","kickoff":"2026-12-06T16:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888366","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T16:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":9,"providerId":"ba2aa96d-e70f-4e03-523c-08def4816f89","roundId":1547,"leagueId":70,"home":"KAS","away":"GOZ","homeName":"Kasımpaşa","awayName":"Göztepe","kickoffRaw":"2026-12-07T20:00:00","kickoff":"2026-12-07T17:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"tur.1","matchId":"401888235","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=20261207","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-07T17:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":10,"providerId":"c43c3f4e-4ed6-4145-45f3-08def9453ab4","roundId":1547,"leagueId":6,"home":"EIN","away":"SVW","homeName":"Eintracht Frankfurt","awayName":"Werder Bremen","kickoffRaw":"2026-12-05T20:30:00","kickoff":"2026-12-05T17:30:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"ger.1","matchId":"401884714","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/ger.1/scoreboard?dates=20261205","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-05T17:30Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":11,"providerId":"52df5747-8635-49cb-4f55-08def9453ab4","roundId":1547,"leagueId":26,"home":"MAR","away":"NIC","homeName":"Marsilya","awayName":"Nice","kickoffRaw":"2026-12-06T22:45:00","kickoff":"2026-12-06T19:45:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"fra.1","matchId":"401876383","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/fra.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T19:45Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":12,"providerId":"4f7f6562-3170-46ac-574f-08def9453ab4","roundId":1547,"leagueId":36,"home":"CHE","away":"LIV","homeName":"Chelsea","awayName":"Liverpool","kickoffRaw":"2026-12-05T15:30:00","kickoff":"2026-12-05T12:30:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"eng.1","matchId":"401879213","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates=20261205","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-05T12:30Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":13,"providerId":"fa44a2d7-1275-492c-5750-08def9453ab4","roundId":1547,"leagueId":36,"home":"BRE","away":"MCI","homeName":"Brentford","awayName":"Manchester City","kickoffRaw":"2026-12-05T23:00:00","kickoff":"2026-12-05T20:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"eng.1","matchId":"401879214","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates=20261205","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-05T20:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":14,"providerId":"ab9c376c-dc3e-44d0-5755-08def9453ab4","roundId":1547,"leagueId":36,"home":"TOT","away":"ARS","homeName":"Tottenham Hotspur","awayName":"Arsenal","kickoffRaw":"2026-12-06T19:30:00","kickoff":"2026-12-06T16:30:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"eng.1","matchId":"401879209","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T16:30Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}},
  {"id":15,"providerId":"11dde333-fb82-4f7c-7191-08def489a5a2","roundId":1547,"leagueId":44,"home":"ATM","away":"BET","homeName":"Atletico Madrid","awayName":"Real Betis","kickoffRaw":"2026-12-06T23:00:00","kickoff":"2026-12-06T20:00:00.000Z","timezoneStatus":"independently-matched-utc","providerStatusRaw":null,"providerUpdatedAtRaw":null,"status":"unconfirmed","result":null,"kickoffSource":{"provider":"espn","league":"esp.1","matchId":"401882784","url":"https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/scoreboard?dates=20261206","fetchedAt":"2026-12-03T17:35:29.761Z","rawKickoff":"2026-12-06T20:00Z","status":"STATUS_SCHEDULED","matchingPolicy":"unique club identities and available provider IDs, home/away, league and same calendar date"}}
];

if (typeof module !== 'undefined' && module.exports) { module.exports = { TEAMS_DATA, FIXTURES_DATA }; }
