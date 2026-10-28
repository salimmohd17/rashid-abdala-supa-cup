export const matchesData = [
  // Completed Results
  {
    id: 101,
    stage: "Round 1",
    teamOne: {
      name: "Ukunda FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Kombani United",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    scoreOne: 2,
    scoreTwo: 1,
    yellowCards: 3,
    redCards: 0,
    attendance: 1200,
    date: "2026-07-10",
    venue: "Ukunda Grounds",
    status: "Finished",
    lineups: {
      teamOne: [1, 2, 3, 4],
      teamTwo: [17, 18, 19, 20],
    },
    goals: [
      { scorerId: 1, assistId: 2, minute: 15, teamId: 1 },
      { scorerId: 2, assistId: 1, minute: 42, teamId: 1 },
      { scorerId: 17, assistId: 18, minute: 78, teamId: 5 }
    ]
  },
  {
    id: 102,
    stage: "Round 1",
    teamOne: {
      name: "Tiwi Stars",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Diani United",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    scoreOne: 0,
    scoreTwo: 0,
    yellowCards: 2,
    redCards: 1,
    attendance: 900,
    date: "2026-07-10",
    venue: "Tiwi Grounds",
    status: "Finished",
    lineups: {
      teamOne: [9, 10, 11, 12],
      teamTwo: [5, 6, 7, 8],
    },
    goals: []
  },
  {
    id: 103,
    stage: "Round 1",
    teamOne: {
      name: "Msambweni FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Waa FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    scoreOne: 3,
    scoreTwo: 2,
    yellowCards: 4,
    redCards: 0,
    attendance: 1500,
    date: "2026-07-11",
    venue: "Ukunda Grounds",
    status: "Finished",
    lineups: {
      teamOne: [13, 14, 15, 16],
      teamTwo: [21, 22, 23, 24],
    },
    goals: [
      { scorerId: 13, assistId: 14, minute: 10, teamId: 4 },
      { scorerId: 21, assistId: 22, minute: 33, teamId: 6 },
      { scorerId: 14, assistId: 15, minute: 55, teamId: 4 },
      { scorerId: 22, assistId: 21, minute: 70, teamId: 6 },
      { scorerId: 13, assistId: null, minute: 88, teamId: 4 }
    ]
  },

  // Upcoming Fixtures
  {
    id: 1,
    stage: "Group A • Matchday 1",
    teamOne: {
      name: "Ukunda FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Kombani United",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-12",
    time: "3:00 PM",
    datetime: "2026-07-12T15:00:00",
    venue: "Ukunda Grounds",
    status: "Upcoming",
    preview: "Ukunda FC begins their campaign against Kombani United in a highly anticipated Group A opener. Both teams will be looking for a strong start in the Rashid Abdalla Super Cup."
  },
  {
    id: 2,
    stage: "Group A • Matchday 1",
    teamOne: {
      name: "Tiwi Stars",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Diani United",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-12",
    time: "5:30 PM",
    datetime: "2026-07-12T17:30:00",
    venue: "Diani Sports Ground",
    status: "Upcoming",
    preview: "Tiwi Stars face Diani United in a local football battle. The match promises intensity, teamwork and exciting moments for supporters."
  },
  {
    id: 4,
    stage: "Group B • Matchday 1",
    teamOne: {
      name: "Gombato FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Mvindeni FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-13",
    time: "4:30 PM",
    datetime: "2026-07-13T16:30:00",
    venue: "Waa Grounds",
    status: "Upcoming",
    preview: "Gombato FC and Mvindeni FC meet in Group B action. Both sides will compete for important points as they push towards qualification."
  },
  {
    id: 5,
    stage: "Group A • Matchday 2",
    teamOne: {
      name: "Ukunda FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Tiwi Stars",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-18",
    time: "3:00 PM",
    datetime: "2026-07-18T15:00:00",
    venue: "Ukunda Grounds",
    status: "Upcoming",
    preview: "A crucial Group A encounter where Ukunda FC takes on Tiwi Stars. The result could play a big role in determining qualification."
  },
  {
    id: 6,
    stage: "Group A • Matchday 2",
    teamOne: {
      name: "Kombani United",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Diani United",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-18",
    time: "5:30 PM",
    datetime: "2026-07-18T17:30:00",
    venue: "Kombani Grounds",
    status: "Upcoming",
    preview: "Kombani United hosts Diani United in a competitive Group A fixture expected to deliver attacking football and strong rivalry."
  },
  {
    id: 8,
    stage: "Group B • Matchday 2",
    teamOne: {
      name: "Waa FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Mvindeni FC",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-19",
    time: "4:30 PM",
    datetime: "2026-07-19T16:30:00",
    venue: "Waa Grounds",
    status: "Upcoming",
    preview: "Waa FC battles Mvindeni FC in another exciting Group B fixture as both teams fight for a place in the knockout stage."
  },
  {
    id: 9,
    stage: "Quarter Final 1",
    teamOne: {
      name: "Winner Group A",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Runner-up Group B",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-30",
    time: "3:00 PM",
    datetime: "2026-07-30T15:00:00",
    venue: "Ukunda Grounds",
    status: "Upcoming",
    preview: "The first quarter final brings together the best performers from the group stages in a high-pressure knockout match."
  },
  {
    id: 10,
    stage: "Quarter Final 2",
    teamOne: {
      name: "Winner Group B",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Runner-up Group A",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-07-30",
    time: "5:30 PM",
    datetime: "2026-07-30T17:30:00",
    venue: "Ukunda Grounds",
    status: "Upcoming",
    preview: "The second quarter final promises a dramatic knockout encounter between two teams fighting for a semi-final place."
  },
  {
    id: 12,
    stage: "Final",
    teamOne: {
      name: "Winner SF",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    teamTwo: {
      name: "Winner SF",
      logo: "/images/logo/placeholder-logo.jpg",
    },
    date: "2026-08-15",
    time: "3:00 PM",
    datetime: "2026-08-15T15:00:00",
    venue: "Ukunda Stadium",
    status: "Upcoming",
    preview: "The grand final decides the champion of the Rashid Abdalla Super Cup. Two teams will battle for glory and tournament history."
  }
];
