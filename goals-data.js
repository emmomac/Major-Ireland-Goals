// IRELAND GOALS — data file
// Every goal scored by the Republic of Ireland at a major tournament finals
// (UEFA European Championship & FIFA World Cup), 1988–2016.
// "watchUrl" is a specific sourced clip. Where none was found, "watchQuery"
// falls back to a YouTube search instead (see script.js).
// Add a new goal by copying an object below and filling in the fields.

const GOALS = [
  // ---------- UEFA EURO 1988 ----------
  {
    id: "houghton-england-88",
    scorer: "Ray Houghton",
    minute: "6",
    opponent: "England",
    tournament: "UEFA Euro 1988",
    date: "12 June 1988",
    result: "England 0–1 Republic of Ireland",
    venue: "Neckarstadion, Stuttgart",
    attendance: "51,373",
    watchUrl: "https://www.youtube.com/watch?v=4Ib5q_KTO7A"
  },
  {
    id: "whelan-ussr-88",
    scorer: "Ronnie Whelan",
    minute: "38",
    opponent: "Soviet Union",
    tournament: "UEFA Euro 1988",
    date: "15 June 1988",
    result: "Republic of Ireland 1–1 Soviet Union",
    venue: "Niedersachsenstadion, Hanover",
    attendance: "38,308",
    watchUrl: "https://www.youtube.com/watch?v=pJzloT3t4ms"
  },

  // ---------- ITALIA 90 ----------
  {
    id: "sheedy-england-90",
    scorer: "Kevin Sheedy",
    minute: "73",
    opponent: "England",
    tournament: "Italia 90",
    date: "11 June 1990",
    result: "England 1–1 Republic of Ireland",
    venue: "Stadio Sant'Elia, Cagliari",
    attendance: "35,238",
    watchUrl: "https://www.youtube.com/watch?v=QPpEeV0Xzfo"
  },
  {
    id: "quinn-netherlands-90",
    scorer: "Niall Quinn",
    minute: "71",
    opponent: "Netherlands",
    tournament: "Italia 90",
    date: "21 June 1990",
    result: "Republic of Ireland 1–1 Netherlands",
    venue: "Stadio La Favorita, Palermo",
    attendance: "34,090",
    watchUrl: "https://www.youtube.com/watch?v=Zux93NfUoy0"
  },

  // ---------- USA 94 ----------
  {
    id: "houghton-italy-94",
    scorer: "Ray Houghton",
    minute: "11",
    opponent: "Italy",
    tournament: "USA 94",
    date: "18 June 1994",
    result: "Republic of Ireland 1–0 Italy",
    venue: "Giants Stadium, New Jersey",
    attendance: "74,624",
    watchUrl: "https://www.youtube.com/watch?v=vGQplbF_akc"
  },
  {
    id: "aldridge-mexico-94",
    scorer: "John Aldridge",
    minute: "84",
    opponent: "Mexico",
    tournament: "USA 94",
    date: "24 June 1994",
    result: "Mexico 2–1 Republic of Ireland",
    venue: "Citrus Bowl, Orlando",
    attendance: "60,790",
    watchUrl: "https://www.youtube.com/watch?v=viL7dGd9tmk"
  },

  // ---------- 2002 WORLD CUP ----------
  {
    id: "holland-cameroon-02",
    scorer: "Matt Holland",
    minute: "52",
    opponent: "Cameroon",
    tournament: "2002 World Cup",
    date: "1 June 2002",
    result: "Republic of Ireland 1–1 Cameroon",
    venue: "Niigata Big Swan Stadium",
    attendance: "33,679",
    watchUrl: "https://www.youtube.com/watch?v=J9pYT3KCYOc"
  },
  {
    id: "keane-germany-02",
    scorer: "Robbie Keane",
    minute: "90+2",
    opponent: "Germany",
    tournament: "2002 World Cup",
    date: "5 June 2002",
    result: "Germany 1–1 Republic of Ireland",
    venue: "Kashima Stadium, Ibaraki",
    attendance: "35,854",
    watchUrl: "https://www.youtube.com/watch?v=XsLzoWizARc"
  },
  {
    id: "keane-saudi-02",
    scorer: "Robbie Keane",
    minute: "7",
    opponent: "Saudi Arabia",
    tournament: "2002 World Cup",
    date: "11 June 2002",
    result: "Republic of Ireland 3–0 Saudi Arabia",
    venue: "International Stadium, Yokohama",
    attendance: "65,320",
    watchUrl: "https://www.youtube.com/watch?v=9TUH8mi4Rfk"
  },
  {
    id: "breen-saudi-02",
    scorer: "Gary Breen",
    minute: "61",
    opponent: "Saudi Arabia",
    tournament: "2002 World Cup",
    date: "11 June 2002",
    result: "Republic of Ireland 3–0 Saudi Arabia",
    venue: "International Stadium, Yokohama",
    attendance: "65,320",
    watchUrl: "https://www.youtube.com/watch?v=j-4XJNVZmMU"
  },
  {
    id: "duff-saudi-02",
    scorer: "Damien Duff",
    minute: "87",
    opponent: "Saudi Arabia",
    tournament: "2002 World Cup",
    date: "11 June 2002",
    result: "Republic of Ireland 3–0 Saudi Arabia",
    venue: "International Stadium, Yokohama",
    attendance: "65,320",
    watchUrl: "https://www.youtube.com/watch?v=gto2OFOlWfM"
  },
  {
    id: "keane-spain-02",
    scorer: "Robbie Keane (pen.)",
    minute: "90",
    opponent: "Spain",
    tournament: "2002 World Cup",
    date: "16 June 2002",
    result: "Spain 1–1 Republic of Ireland (Spain won on pens)",
    venue: "Suwon World Cup Stadium",
    attendance: "38,926",
    watchUrl: "https://www.youtube.com/watch?v=pt5uUkxCx5g"
  },

  // ---------- UEFA EURO 2012 ----------
  {
    id: "stledger-croatia-12",
    scorer: "Sean St Ledger",
    minute: "19",
    opponent: "Croatia",
    tournament: "UEFA Euro 2012",
    date: "10 June 2012",
    result: "Republic of Ireland 1–3 Croatia",
    venue: "Municipal Stadium, Poznań",
    attendance: "43,200",
    // No standalone clip found — falls back to a YouTube search.
    watchQuery: "Sean St Ledger goal Croatia Euro 2012"
  },

  // ---------- UEFA EURO 2016 ----------
  {
    id: "hoolahan-sweden-16",
    scorer: "Wes Hoolahan",
    minute: "48",
    opponent: "Sweden",
    tournament: "UEFA Euro 2016",
    date: "13 June 2016",
    result: "Republic of Ireland 1–1 Sweden",
    venue: "Stade de France, Paris",
    attendance: "73,419",
    watchUrl: "https://www.youtube.com/watch?v=sxtTw1YFJ5Q"
  },
  {
    id: "brady-italy-16",
    scorer: "Robbie Brady",
    minute: "85",
    opponent: "Italy",
    tournament: "UEFA Euro 2016",
    date: "22 June 2016",
    result: "Republic of Ireland 1–0 Italy",
    venue: "Stade Pierre-Mauroy, Lille",
    attendance: "44,268",
    watchUrl: "https://www.youtube.com/watch?v=nvl3_bXclW0"
  },
  {
    id: "brady-france-16",
    scorer: "Robbie Brady (pen.)",
    minute: "2",
    opponent: "France",
    tournament: "UEFA Euro 2016",
    date: "26 June 2016",
    result: "France 2–1 Republic of Ireland",
    venue: "Groupama Stadium, Lyon",
    attendance: "56,279",
    watchUrl: "https://www.youtube.com/watch?v=aJWSiK_dPGE"
  }
];
