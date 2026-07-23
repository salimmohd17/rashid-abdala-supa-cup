// Import logos
import champion2025Logo from "../../assets/images/honors/logo.jpg";
import champion2024Logo from "../../assets/images/honors/logo.jpg";
import champion2023Logo from "../../assets/images/honors/logo.jpg";

// Import cover images
import champion2025Cover from "../../assets/images/honors/cover.jpg";
import champion2024Cover from "../../assets/images/honors/cover.jpg";
import champion2023Cover from "../../assets/images/honors/cover.jpg";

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

    // Club Information
    founded: "2012",
    stadium: "Kwale Stadium",
    coach: "Ali Hassan",
    captain: "Mohamed Juma",

    // Tournament Record
    matches: 6,
    wins: 5,
    draws: 1,
    losses: 0,

    goalsFor: 16,
    goalsAgainst: 4,
    cleanSheets: 3,

    // Statistics Cards
    stats: [
      {
        label: "Matches",
        value: 6,
      },
      {
        label: "Goals",
        value: 16,
      },
      {
        label: "Wins",
        value: 5,
      },
      {
        label: "Clean Sheets",
        value: 3,
      },
    ],

    // Final
    final: {
      opponent: "Ukunda Stars",
      score: "3 - 1",

      venue: "Kwale Stadium",

      date: "28 December 2025",

      attendance: "5,200",

      referee: "David Mwangi",

      playerOfTheMatch: "Mohamed Juma",
    },

    // Awards
    awards: [
      "Tournament Champions",
      "Best Attack",
      "Best Defence",
    ],

    // Team Leaders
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

    // Journey
    journey: [
      {
        stage: "Quarter Final",
        opponent: "Young Stars",
        result: "2-0",
      },
      {
        stage: "Semi Final",
        opponent: "Shimba FC",
        result: "1-0",
      },
      {
        stage: "Final",
        opponent: "Ukunda Stars",
        result: "3-1",
      },
    ],

    gallery: [],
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
      "Ukunda Stars impressed throughout the tournament with energetic football and excellent teamwork to become worthy champions.",

    founded: "2010",
    stadium: "Ukunda Grounds",
    coach: "Ahmed Salim",
    captain: "Yusuf Ali",

    matches: 6,
    wins: 4,
    draws: 2,
    losses: 0,

    goalsFor: 14,
    goalsAgainst: 5,
    cleanSheets: 2,

    stats: [
      {
        label: "Matches",
        value: 6,
      },
      {
        label: "Goals",
        value: 14,
      },
      {
        label: "Wins",
        value: 4,
      },
      {
        label: "Clean Sheets",
        value: 2,
      },
    ],

    final: {
      opponent: "Mvindeni FC",
      score: "2 - 0",
      venue: "Kwale Stadium",
      date: "29 December 2024",
      attendance: "4,700",
      referee: "John Mutiso",
      playerOfTheMatch: "Yusuf Ali",
    },

    awards: [
      "Tournament Champions",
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

    journey: [
      {
        stage: "Quarter Final",
        opponent: "Likoni FC",
        result: "2-1",
      },
      {
        stage: "Semi Final",
        opponent: "Young Boys",
        result: "1-0",
      },
      {
        stage: "Final",
        opponent: "Mvindeni FC",
        result: "2-0",
      },
    ],

    gallery: [],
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
      "Mvindeni FC displayed consistency and resilience from the opening match to the final to secure the championship.",

    founded: "2011",
    stadium: "Mvindeni Arena",
    coach: "Salim Omar",
    captain: "Ali Bakari",

    matches: 6,
    wins: 5,
    draws: 0,
    losses: 1,

    goalsFor: 15,
    goalsAgainst: 6,
    cleanSheets: 2,

    stats: [
      {
        label: "Matches",
        value: 6,
      },
      {
        label: "Goals",
        value: 15,
      },
      {
        label: "Wins",
        value: 5,
      },
      {
        label: "Clean Sheets",
        value: 2,
      },
    ],

    final: {
      opponent: "Mnarani FC",
      score: "2 - 1",
      venue: "Kwale Stadium",
      date: "30 December 2023",
      attendance: "4,300",
      referee: "Peter Otieno",
      playerOfTheMatch: "Ali Bakari",
    },

    awards: [
      "Tournament Champions",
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

    journey: [
      {
        stage: "Quarter Final",
        opponent: "Kwale United",
        result: "3-1",
      },
      {
        stage: "Semi Final",
        opponent: "Ukunda Stars",
        result: "1-0",
      },
      {
        stage: "Final",
        opponent: "Mnarani FC",
        result: "2-1",
      },
    ],

    gallery: [],
  },
];