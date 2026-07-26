// ======================================================
// 2025
// ======================================================

// Club
import champion2025Logo from "../../assets/images/honors/champions/2025/logo.jpg";
import champion2025Cover from "../../assets/images/honors/champions/2025/cover.jpg";

// Gallery
import champion2025Gallery1 from "../../assets/images/honors/champions/2025/gallery/gallery1.jpg";
import champion2025Gallery2 from "../../assets/images/honors/champions/2025/gallery/gallery2.jpg";
import champion2025Gallery3 from "../../assets/images/honors/champions/2025/gallery/gallery3.jpg";
import champion2025Gallery4 from "../../assets/images/honors/champions/2025/gallery/gallery4.jpg";

// Thumbnail
import champion2025Thumbnail from "../../assets/images/honors/champions/2025/thumbnail.jpg";


// ======================================================
// 2024
// ======================================================

import champion2024Logo from "../../assets/images/honors/champions/2024/logo.jpg";
import champion2024Cover from "../../assets/images/honors/champions/2024/cover.jpg";

import champion2024Gallery1 from "../../assets/images/honors/champions/2024/gallery/gallery1.jpg";
import champion2024Gallery2 from "../../assets/images/honors/champions/2024/gallery/gallery2.jpg";
import champion2024Gallery3 from "../../assets/images/honors/champions/2024/gallery/gallery3.jpg";
import champion2024Gallery4 from "../../assets/images/honors/champions/2024/gallery/gallery4.jpg";

import champion2024Thumbnail from "../../assets/images/honors/champions/2024/thumbnail.jpg";


// ======================================================
// 2023
// ======================================================

import champion2023Logo from "../../assets/images/honors/champions/2023/logo.jpg";
import champion2023Cover from "../../assets/images/honors/champions/2023/cover.jpg";

import champion2023Gallery1 from "../../assets/images/honors/champions/2023/gallery/gallery1.jpg";
import champion2023Gallery2 from "../../assets/images/honors/champions/2023/gallery/gallery2.jpg";
import champion2023Gallery3 from "../../assets/images/honors/champions/2023/gallery/gallery3.jpg";
import champion2023Gallery4 from "../../assets/images/honors/champions/2023/gallery/gallery4.jpg";

import champion2023Thumbnail from "../../assets/images/honors/champions/2023/thumbnail.jpg";

export const champions = [
  {
  id: 1,

  // Tournament
  year: 2025,
  edition: "5th Edition",

  // Club
  team: "Mnarani FC",
  nickname: "The Sea Warriors",

  logo: champion2025Logo,
  coverImage: champion2025Cover,

  slogan: "Champions Through Determination",

  description:
    "Mnarani FC produced an outstanding tournament campaign, combining disciplined defending with clinical finishing to lift the Rashid Abdalla Super Cup trophy.",

  founded: "2012",
  stadium: "Kwale Stadium",
  coach: "Ali Hassan",
  captain: "Mohamed Juma",

  // Club Statistics
  stats: [
    {
      label: "Matches",
      value: 6,
    },
    {
      label: "Wins",
      value: 5,
    },
    {
      label: "Goals",
      value: 16,
    },
    {
      label: "Clean Sheets",
      value: 3,
    },
  ],

  // Final Match
  final: {
    opponent: "Ukunda Stars",
    opponentLogo: champion2024Logo,

    score: "3 - 1",

    venue: "Kwale Stadium",

    date: "28 December 2025",

    kickoff: "3:00 PM",

    attendance: 5200,

    weather: "Sunny • 30°C",

    playerOfTheMatch: "Mohamed Juma",

    referee: {
      main: "David Mwangi",
      assistant1: "John Mutiso",
      assistant2: "Peter Otieno",
      fourthOfficial: "Ahmed Salim",
      commissioner: "Football Kenya Federation",
    },
  },

  // Match Statistics
  matchStatistics: [
    {
      label: "Possession",
      home: "58%",
      away: "42%",
    },
    {
      label: "Shots",
      home: 15,
      away: 9,
    },
    {
      label: "Shots On Target",
      home: 8,
      away: 4,
    },
    {
      label: "Corners",
      home: 7,
      away: 3,
    },
    {
      label: "Fouls",
      home: 12,
      away: 16,
    },
    {
      label: "Yellow Cards",
      home: 2,
      away: 3,
    },
  ],

  // Timeline
  timeline: [
    {
      id: 1,
      minute: "15'",
      type: "Goal",
      player: "Mohamed Juma",
      description: "Powerful strike from inside the penalty area.",
    },
    {
      id: 2,
      minute: "39'",
      type: "Yellow Card",
      player: "Ali Hassan",
      description: "Late challenge in midfield.",
    },
    {
      id: 3,
      minute: "52'",
      type: "Goal",
      player: "Ukunda Stars",
      description: "Equalised with a header from a corner.",
    },
    {
      id: 4,
      minute: "68'",
      type: "Goal",
      player: "Abdallah Omar",
      description: "Brilliant finish after a quick counter attack.",
    },
    {
      id: 5,
      minute: "84'",
      type: "Goal",
      player: "Mohamed Juma",
      description: "Sealed the championship with a calm finish.",
    },
  ],

  // Starting Lineups
  lineups: {
    home: [
      {
        number: 1,
        name: "Salim Ali",
        position: "GK",
        image: null,
      },
      {
        number: 2,
        name: "Mohamed Juma",
        position: "DF",
        image: null,
      },
      {
        number: 4,
        name: "Ali Hassan",
        position: "DF",
        image: null,
      },
      {
        number: 6,
        name: "Abdallah Omar",
        position: "MF",
        image: null,
      },
      {
        number: 9,
        name: "Hassan Said",
        position: "FW",
        image: null,
      },
    ],

    away: [
      {
        number: 1,
        name: "Yusuf Ali",
        position: "GK",
        image: null,
      },
      {
        number: 3,
        name: "Juma Rashid",
        position: "DF",
        image: null,
      },
      {
        number: 5,
        name: "Bakari Said",
        position: "MF",
        image: null,
      },
      {
        number: 7,
        name: "Omar Suleiman",
        position: "FW",
        image: null,
      },
      {
        number: 10,
        name: "Ali Omar",
        position: "FW",
        image: null,
      },
    ],
  },

  // Awards
  awards: [
    "Tournament Champions",
    "Best Attack",
    "Best Defence",
    "Fair Play Award",
  ],
  topScorer: {
  name: "Abdallah Omar",
  goals: 7,
},

topAssist: {
  name: "Mohamed Juma",
  assists: 5,
},

bestGoalkeeper: {
  name: "Salim Ali",
  cleanSheets: 3,
},

  // Gallery
  gallery: [
    {
      id: 1,
      title: "Kickoff",
      image: champion2025Gallery1,
    },
    {
      id: 2,
      title: "Opening Goal",
      image: champion2025Gallery2,
    },
    {
      id: 3,
      title: "Captain Lifting Trophy",
      image: champion2025Gallery3,
    },
    {
      id: 4,
      title: "Champions Celebration",
      image: champion2025Gallery4,
    },
  ],

  // Video Highlights
  highlights: [
    {
      id: 1,
      title: "Final Match Highlights",
      thumbnail: champion2025Thumbnail,
      duration: "6:12",
      video: "https://www.youtube.com/watch?v=example",
    },
  ],
},
{
  id: 2,

  year: 2024,
  edition: "4th Edition",

  team: "Ukunda Stars",
  nickname: "The Blue Army",

  logo: champion2024Logo,
  coverImage: champion2024Cover,

  slogan: "United We Win",

  description:
    "Ukunda Stars displayed energetic football, tactical discipline and consistency throughout the tournament to become deserving champions.",

  founded: "2010",
  stadium: "Ukunda Grounds",
  coach: "Ahmed Salim",
  captain: "Yusuf Ali",

  stats: [
    { label: "Matches", value: 6 },
    { label: "Wins", value: 4 },
    { label: "Goals", value: 14 },
    { label: "Clean Sheets", value: 2 },
  ],

  final: {
    opponent: "Mvindeni FC",
    opponentLogo: champion2023Logo,

    score: "2 - 0",

    venue: "Kwale Stadium",

    date: "29 December 2024",

    kickoff: "3:00 PM",

    attendance: 4700,

    weather: "Cloudy • 28°C",

    playerOfTheMatch: "Yusuf Ali",

    referee: {
      main: "John Mutiso",
      assistant1: "Peter Otieno",
      assistant2: "David Mwangi",
      fourthOfficial: "Ali Hassan",
      commissioner: "Football Kenya Federation",
    },
  },

  matchStatistics: [
    { label: "Possession", home: "54%", away: "46%" },
    { label: "Shots", home: 13, away: 8 },
    { label: "Shots On Target", home: 7, away: 3 },
    { label: "Corners", home: 5, away: 4 },
    { label: "Fouls", home: 11, away: 13 },
    { label: "Yellow Cards", home: 1, away: 2 },
  ],

  timeline: [
    {
      id: 1,
      minute: "24'",
      type: "Goal",
      player: "Juma Rashid",
      description: "Opened the scoring with a low finish.",
    },
    {
      id: 2,
      minute: "49'",
      type: "Yellow Card",
      player: "Bakari Said",
      description: "Late tackle.",
    },
    {
      id: 3,
      minute: "81'",
      type: "Goal",
      player: "Yusuf Ali",
      description: "Finished the match with a brilliant strike.",
    },
  ],

  lineups: {
    home: [
      { number: 1, name: "Bakari Said", position: "GK", image: null },
      { number: 2, name: "Yusuf Ali", position: "DF", image: null },
      { number: 4, name: "Ahmed Omar", position: "DF", image: null },
      { number: 6, name: "Juma Rashid", position: "MF", image: null },
      { number: 9, name: "Ali Hamisi", position: "FW", image: null },
    ],

    away: [
      { number: 1, name: "Hamisi Said", position: "GK", image: null },
      { number: 3, name: "Ali Bakari", position: "DF", image: null },
      { number: 5, name: "Issa Hamisi", position: "MF", image: null },
      { number: 7, name: "Omar Suleiman", position: "FW", image: null },
      { number: 10, name: "Salim Omar", position: "FW", image: null },
    ],
  },

  awards: [
    "Tournament Champions",
    "Best Midfield",
  ],
  topScorer: {
  name: "Juma Rashid",
  goals: 6,
},

topAssist: {
  name: "Yusuf Ali",
  assists: 4,
},

bestGoalkeeper: {
  name: "Bakari Said",
  cleanSheets: 2,
},

  gallery: [
    { id: 1, title: "Kickoff", image: champion2024Gallery1 },
    { id: 2, title: "Goal Celebration", image: champion2024Gallery2 },
    { id: 3, title: "Captain", image: champion2024Gallery3 },
    { id: 4, title: "Champions", image: champion2024Gallery4 },
  ],

  highlights: [
    {
      id: 1,
      title: "Final Highlights",
      thumbnail: champion2024Thumbnail,
      duration: "5:48",
      video: "https://www.youtube.com/watch?v=example",
    },
  ],
},
{
  id: 3,

  year: 2023,
  edition: "3rd Edition",

  team: "Mvindeni FC",
  nickname: "The Eagles",

  logo: champion2023Logo,
  coverImage: champion2023Cover,

  slogan: "Soaring Higher Together",

  description:
    "Mvindeni FC combined determination, teamwork and consistency from the first whistle to the final to lift the championship trophy.",

  founded: "2011",
  stadium: "Mvindeni Arena",
  coach: "Salim Omar",
  captain: "Ali Bakari",

  stats: [
    { label: "Matches", value: 6 },
    { label: "Wins", value: 5 },
    { label: "Goals", value: 15 },
    { label: "Clean Sheets", value: 2 },
  ],

  final: {
    opponent: "Mnarani FC",
    opponentLogo: champion2025Logo,

    score: "2 - 1",

    venue: "Kwale Stadium",

    date: "30 December 2023",

    kickoff: "3:00 PM",

    attendance: 4300,

    weather: "Sunny • 29°C",

    playerOfTheMatch: "Ali Bakari",

    referee: {
      main: "Peter Otieno",
      assistant1: "John Mutiso",
      assistant2: "David Mwangi",
      fourthOfficial: "Ahmed Salim",
      commissioner: "Football Kenya Federation",
    },
  },

  matchStatistics: [
    { label: "Possession", home: "51%", away: "49%" },
    { label: "Shots", home: 12, away: 11 },
    { label: "Shots On Target", home: 6, away: 5 },
    { label: "Corners", home: 4, away: 5 },
    { label: "Fouls", home: 10, away: 12 },
    { label: "Yellow Cards", home: 2, away: 2 },
  ],

  timeline: [
    {
      id: 1,
      minute: "17'",
      type: "Goal",
      player: "Ali Bakari",
      description: "Opened the scoring.",
    },
    {
      id: 2,
      minute: "61'",
      type: "Goal",
      player: "Mnarani FC",
      description: "Equalised from close range.",
    },
    {
      id: 3,
      minute: "83'",
      type: "Goal",
      player: "Issa Hamisi",
      description: "Scored the winning goal.",
    },
  ],

  lineups: {
    home: [
      { number: 1, name: "Hamisi Said", position: "GK", image: null },
      { number: 2, name: "Ali Bakari", position: "DF", image: null },
      { number: 4, name: "Issa Hamisi", position: "MF", image: null },
      { number: 6, name: "Salim Omar", position: "MF", image: null },
      { number: 9, name: "Mohamed Ali", position: "FW", image: null },
    ],

    away: [
      { number: 1, name: "Salim Ali", position: "GK", image: null },
      { number: 2, name: "Mohamed Juma", position: "DF", image: null },
      { number: 5, name: "Abdallah Omar", position: "MF", image: null },
      { number: 7, name: "Hassan Said", position: "FW", image: null },
      { number: 10, name: "Ali Hassan", position: "FW", image: null },
    ],
  },

  awards: [
    "Tournament Champions",
    "Best Team Spirit",
  ],
  topScorer: {
  name: "Ali Bakari",
  goals: 5,
},

topAssist: {
  name: "Issa Hamisi",
  assists: 4,
},

bestGoalkeeper: {
  name: "Hamisi Said",
  cleanSheets: 2,
},

  gallery: [
    { id: 1, title: "Kickoff", image: champion2023Gallery1 },
    { id: 2, title: "Goal", image: champion2023Gallery2 },
    { id: 3, title: "Celebration", image: champion2023Gallery3 },
    { id: 4, title: "Trophy Lift", image: champion2023Gallery4 },
  ],

  highlights: [
    {
      id: 1,
      title: "Final Highlights",
      thumbnail: champion2023Thumbnail,
      duration: "5:16",
      video: "https://www.youtube.com/watch?v=example",
    },
  ],
}
];