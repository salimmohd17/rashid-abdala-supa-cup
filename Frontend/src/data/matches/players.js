import { teamsData } from "./teamsData";

const PLAYER_PHOTO = "/images/logo/placeholder-player.jpg";
const TEAM_LOGO = "/images/logo/placeholder-logo.jpg";

const defaultStats = {
  appearances: 0,
  goals: 0,
  assists: 0,
  yellowCards: 0,
  redCards: 0,
  minutesPlayed: 0,
  rating: "-"
};

const rawPlayers = [
  // Ukunda FC (id: 1)
  {
    id: 1,
    teamId: 1,
    name: "Ahmed Ali",
    photo: PLAYER_PHOTO,
    jersey: 9,
    position: "Forward",
    age: 24,
    nationality: "Kenya",
    dateOfBirth: "12 March 2002",
    height: "178 cm",
    weight: "72 kg",
    preferredFoot: "Right",
    biography: "Ahmed Ali is a clinical striker known for his pace, intelligent movement, and composed finishing inside the penalty area.",
    statistics: {
      appearances: 12,
      goals: 8,
      assists: 5,
      yellowCards: 2,
      redCards: 0,
      minutesPlayed: 1024,
      rating: 8.7,
    },
    achievements: ["Top Scorer - 2025 Season", "Player of the Month - June 2026", "Tournament Best XI"]
  },
  {
    id: 2,
    teamId: 1,
    name: "Salim Omar",
    photo: PLAYER_PHOTO,
    jersey: 8,
    position: "Midfielder",
    age: 26,
    nationality: "Kenya",
    dateOfBirth: "5 August 2000",
    height: "175 cm",
    weight: "70 kg",
    preferredFoot: "Left",
    biography: "Salim Omar is a creative midfielder with exceptional vision and passing ability. He controls the tempo of matches and is renowned for creating scoring opportunities.",
    statistics: {
      appearances: 12,
      goals: 4,
      assists: 9,
      yellowCards: 1,
      redCards: 0,
      minutesPlayed: 1088,
      rating: 8.5,
    },
    achievements: ["Most Assists - 2025", "Best Midfielder Award", "Club Vice Captain"]
  },
  {
    id: 3,
    teamId: 1,
    name: "Yusuf Hassan",
    photo: PLAYER_PHOTO,
    jersey: 4,
    position: "Defender",
    age: 25,
    nationality: "Kenya",
    biography: "Reliable defender for Ukunda FC.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.8 },
    achievements: []
  },
  {
    id: 4,
    teamId: 1,
    name: "Ali Juma",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 28,
    nationality: "Kenya",
    biography: "Vocal and alert goalkeeper.",
    statistics: { ...defaultStats, appearances: 12, rating: 8.0 },
    achievements: []
  },

  // Diani United (id: 2)
  {
    id: 5,
    teamId: 2,
    name: "Hassan Mwangi",
    photo: PLAYER_PHOTO,
    jersey: 10,
    position: "Forward",
    age: 25,
    nationality: "Kenya",
    dateOfBirth: "14 May 2001",
    height: "180 cm",
    weight: "75 kg",
    preferredFoot: "Right",
    biography: "Hassan Mwangi is the captain of Diani United. He is known for his leadership, aerial ability, and holdup play.",
    statistics: {
      appearances: 12,
      goals: 6,
      assists: 3,
      yellowCards: 2,
      redCards: 0,
      minutesPlayed: 980,
      rating: 8.2,
    },
    achievements: ["Diani MVP 2025", "Club Captain"]
  },
  {
    id: 6,
    teamId: 2,
    name: "Zubair Juma",
    photo: PLAYER_PHOTO,
    jersey: 7,
    position: "Midfielder",
    age: 24,
    nationality: "Kenya",
    biography: "Hardworking midfielder.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.5 },
    achievements: []
  },
  {
    id: 7,
    teamId: 2,
    name: "Kassim Said",
    photo: PLAYER_PHOTO,
    jersey: 5,
    position: "Defender",
    age: 26,
    nationality: "Kenya",
    biography: "Solid center-back.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.9 },
    achievements: []
  },
  {
    id: 8,
    teamId: 2,
    name: "Mohamed Bakari",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 27,
    nationality: "Kenya",
    biography: "Experienced shot stopper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.7 },
    achievements: []
  },

  // Tiwi Stars (id: 3)
  {
    id: 9,
    teamId: 3,
    name: "Brian Otieno",
    photo: PLAYER_PHOTO,
    jersey: 11,
    position: "Forward",
    age: 23,
    nationality: "Kenya",
    dateOfBirth: "20 September 2003",
    height: "176 cm",
    weight: "68 kg",
    preferredFoot: "Left",
    biography: "Brian Otieno is an energetic winger playing for Tiwi Stars, famous for his electric speed and brilliant crossing.",
    statistics: {
      appearances: 12,
      goals: 5,
      assists: 6,
      yellowCards: 1,
      redCards: 0,
      minutesPlayed: 950,
      rating: 8.1,
    },
    achievements: ["Young Player of the Season Nominee"]
  },
  {
    id: 10,
    teamId: 3,
    name: "Kevin Mwaura",
    photo: PLAYER_PHOTO,
    jersey: 6,
    position: "Midfielder",
    age: 25,
    nationality: "Kenya",
    biography: "Tactically disciplined midfielder.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.6 },
    achievements: []
  },
  {
    id: 11,
    teamId: 3,
    name: "Evans Kipchoge",
    photo: PLAYER_PHOTO,
    jersey: 3,
    position: "Defender",
    age: 24,
    nationality: "Kenya",
    biography: "Athletic fullback.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.5 },
    achievements: []
  },
  {
    id: 12,
    teamId: 3,
    name: "Daniel Kiprono",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 26,
    nationality: "Kenya",
    biography: "Responsive keeper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.8 },
    achievements: []
  },

  // Msambweni FC (id: 4)
  {
    id: 13,
    teamId: 4,
    name: "Festus Wanjala",
    photo: PLAYER_PHOTO,
    jersey: 9,
    position: "Forward",
    age: 27,
    nationality: "Kenya",
    dateOfBirth: "18 November 1998",
    height: "182 cm",
    weight: "80 kg",
    preferredFoot: "Right",
    biography: "Festus Wanjala is the physical talisman of Msambweni FC, leading the line with power and clinical finishes.",
    statistics: {
      appearances: 12,
      goals: 7,
      assists: 2,
      yellowCards: 3,
      redCards: 0,
      minutesPlayed: 1040,
      rating: 8.4,
    },
    achievements: ["Golden Boot Runner Up 2025"]
  },
  {
    id: 14,
    teamId: 4,
    name: "Amos Kiprop",
    photo: PLAYER_PHOTO,
    jersey: 8,
    position: "Midfielder",
    age: 24,
    nationality: "Kenya",
    biography: "Energetic box-to-box midfielder.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.7 },
    achievements: []
  },
  {
    id: 15,
    teamId: 4,
    name: "Julius Njoroge",
    photo: PLAYER_PHOTO,
    jersey: 4,
    position: "Defender",
    age: 26,
    nationality: "Kenya",
    biography: "Strong in aerial duels.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.6 },
    achievements: []
  },
  {
    id: 16,
    teamId: 4,
    name: "Paul Kemboi",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 28,
    nationality: "Kenya",
    biography: "Agile shot stopper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.9 },
    achievements: []
  },

  // Kombani United (id: 5)
  {
    id: 17,
    teamId: 5,
    name: "Victor Oduor",
    photo: PLAYER_PHOTO,
    jersey: 9,
    position: "Forward",
    age: 22,
    nationality: "Kenya",
    dateOfBirth: "10 October 2003",
    height: "174 cm",
    weight: "69 kg",
    preferredFoot: "Right",
    biography: "Victor Oduor is the quick striker of Kombani United, leading their high press and counter attacks.",
    statistics: {
      appearances: 12,
      goals: 5,
      assists: 4,
      yellowCards: 1,
      redCards: 0,
      minutesPlayed: 920,
      rating: 8.0,
    },
    achievements: ["Kombani Top Scorer"]
  },
  {
    id: 18,
    teamId: 5,
    name: "Dennis Mutua",
    photo: PLAYER_PHOTO,
    jersey: 10,
    position: "Midfielder",
    age: 25,
    nationality: "Kenya",
    biography: "Creative play maker.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.6 },
    achievements: []
  },
  {
    id: 19,
    teamId: 5,
    name: "Isaac Kiptoo",
    photo: PLAYER_PHOTO,
    jersey: 2,
    position: "Defender",
    age: 24,
    nationality: "Kenya",
    biography: "Pacy fullback.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.4 },
    achievements: []
  },
  {
    id: 20,
    teamId: 5,
    name: "Samuel Chege",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 27,
    nationality: "Kenya",
    biography: "Dependable goalkeeper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.5 },
    achievements: []
  },

  // Waa FC (id: 6)
  {
    id: 21,
    teamId: 6,
    name: "Omar Mzee",
    photo: PLAYER_PHOTO,
    jersey: 7,
    position: "Forward",
    age: 23,
    nationality: "Kenya",
    biography: "Fast paced winger.",
    statistics: { ...defaultStats, appearances: 12, goals: 2, rating: 7.5 },
    achievements: []
  },
  {
    id: 22,
    teamId: 6,
    name: "Ali Bakari",
    photo: PLAYER_PHOTO,
    jersey: 10,
    position: "Midfielder",
    age: 26,
    nationality: "Kenya",
    biography: "Vibrant playmaker.",
    statistics: { ...defaultStats, appearances: 12, goals: 1, assists: 1, rating: 7.6 },
    achievements: []
  },
  {
    id: 23,
    teamId: 6,
    name: "Juma Ndoro",
    photo: PLAYER_PHOTO,
    jersey: 4,
    position: "Defender",
    age: 25,
    nationality: "Kenya",
    biography: "Disciplined center back.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.4 },
    achievements: []
  },
  {
    id: 24,
    teamId: 6,
    name: "Salim Mwatela",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 27,
    nationality: "Kenya",
    biography: "Reflexive keeper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.3 },
    achievements: []
  },

  // Gombato FC (id: 7)
  {
    id: 25,
    teamId: 7,
    name: "Rama Said",
    photo: PLAYER_PHOTO,
    jersey: 10,
    position: "Forward",
    age: 24,
    nationality: "Kenya",
    biography: "Clever inside forward.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.4 },
    achievements: []
  },
  {
    id: 26,
    teamId: 7,
    name: "Bakari Mwinyi",
    photo: PLAYER_PHOTO,
    jersey: 8,
    position: "Midfielder",
    age: 25,
    nationality: "Kenya",
    biography: "Strong box-to-box presence.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.5 },
    achievements: []
  },
  {
    id: 27,
    teamId: 7,
    name: "Kassim Athman",
    photo: PLAYER_PHOTO,
    jersey: 5,
    position: "Defender",
    age: 26,
    nationality: "Kenya",
    biography: "Hard tackling center back.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.3 },
    achievements: []
  },
  {
    id: 28,
    teamId: 7,
    name: "Mwawasa Ali",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 27,
    nationality: "Kenya",
    biography: "Courageous goalkeeper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.4 },
    achievements: []
  },

  // Mvindeni FC (id: 8)
  {
    id: 29,
    teamId: 8,
    name: "Mwinyi Juma",
    photo: PLAYER_PHOTO,
    jersey: 9,
    position: "Forward",
    age: 25,
    nationality: "Kenya",
    biography: "Powerful center forward.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.3 },
    achievements: []
  },
  {
    id: 30,
    teamId: 8,
    name: "Jumaa Mwavyombo",
    photo: PLAYER_PHOTO,
    jersey: 6,
    position: "Midfielder",
    age: 26,
    nationality: "Kenya",
    biography: "Pass master in center field.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.4 },
    achievements: []
  },
  {
    id: 31,
    teamId: 8,
    name: "Ali Mwanjirani",
    photo: PLAYER_PHOTO,
    jersey: 3,
    position: "Defender",
    age: 24,
    nationality: "Kenya",
    biography: "Calm and composed defender.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.5 },
    achievements: []
  },
  {
    id: 32,
    teamId: 8,
    name: "Mohamed Mwakulonda",
    photo: PLAYER_PHOTO,
    jersey: 1,
    position: "Goalkeeper",
    age: 27,
    nationality: "Kenya",
    biography: "Alert shot stopper.",
    statistics: { ...defaultStats, appearances: 12, rating: 7.2 },
    achievements: []
  }
];

export const players = rawPlayers.map(p => {
  const team = teamsData.find(t => t.id === p.teamId);
  return {
    ...p,
    team: team ? {
      id: team.id,
      name: team.name,
      logo: team.logo,
      coach: team.coach,
      homeGround: team.homeGround
    } : null
  };
});