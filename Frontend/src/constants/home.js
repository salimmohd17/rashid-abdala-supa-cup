import gallery1 from "../assets/images/gallery/gallery1.jpg";
import gallery2 from "../assets/images/gallery/gallery2.jpg";
import gallery3 from "../assets/images/gallery/gallery3.jpg";
import gallery4 from "../assets/images/gallery/gallery4.jpg";
import gallery5 from "../assets/images/gallery/gallery5.jpg";
import gallery6 from "../assets/images/gallery/gallery6.jpg";
import gallery7 from "../assets/images/gallery/gallery7.jpg";
import gallery8 from "../assets/images/gallery/gallery8.jpg";
import gallery9 from "../assets/images/gallery/gallery9.jpg";

import rashidFoundation from "../assets/images/sponsors/rashidfoundation.jpg";
import shabiki from "../assets/images/sponsors/shabiki.png";
import dreamline from "../assets/images/sponsors/dreamline.jpg";
import safaricom from "../assets/images/sponsors/safaricom.png";

export const heroContent = {
  badge: "Welcome to",
  title: "Rashid Abdala Super Cup",
  subtitle: "Where Passion Meets Glory",
  description:
    "The Rashid Abdala Super Cup is a community football tournament dedicated to discovering football talent, promoting unity, sportsmanship, and community development through the beautiful game.",
    
    imageAlt: "Rashid Abdala Super Cup Hero",


  primaryButton: {
    text: "View Fixtures",
    path: "/matches/fixtures",
  },

  secondaryButton: {
    text: "Latest Results",
    path: "/matches/results",
  },
};
import { FaUsers, FaFutbol, FaTrophy, FaFire, FaHandshake, FaBus, FaMobileAlt } from "react-icons/fa";

export const tournamentStats = [
  {
    id: 1,
    icon: FaTrophy,
    value: "24",
    label: "Teams",
  },
  {
    id: 2,
    icon: FaUsers,
    value: "180",
    label: "Players",
  },
  {
    id: 3,
    icon: FaFutbol,
    value: "42",
    label: "Matches",
  },
  {
    id: 4,
    icon: FaFire,
    value: "15K+",
    label: "Fans",
  },
];
export const featuredMatches = [
  {
    id: 1,
    homeTeam: "Shimoni FC",
    homeLogo: "/images/teams/shimoni.png",
    awayTeam: "Lunga Lunga FC",
    awayLogo: "/images/teams/lungalunga.png",
    date: "20 July 2026",
    time: "3:00 PM",
    venue: "Kwale Stadium",
  },
  {
    id: 2,
    homeTeam: "Msambweni United",
    homeLogo: "/images/teams/msambweni.png",
    awayTeam: "Ukunda Stars",
    awayLogo: "/images/teams/ukunda.png",
    date: "22 July 2026",
    time: "4:00 PM",
    venue: "Msambweni Grounds",
  },
  {
    id: 3,
    homeTeam: "Kinango FC",
    homeLogo: "/images/teams/kinango.png",
    awayTeam: "Diani Heroes",
    awayLogo: "/images/teams/diani.png",
    date: "25 July 2026",
    time: "2:00 PM",
    venue: "Kinango Stadium",
  },
];
export const latestNews = [
  {
    id: 1,
    title: "Tournament Kicks Off This Weekend",
    slug: "tournament-kicks-off-this-weekend",
    image:gallery7,
    summary:
      "The Rashid Abdalla Super Cup officially kicks off this weekend with exciting opening fixtures.",
    category: "Tournament",
    author: "RAS Media",
    date: "20 July 2026",
  },
  {
    id: 2,
    title: "Registration Extended",
    slug: "registration-extended",
    image: gallery8,
    summary:
      "Registration has been extended to allow more community teams to participate.",
    category: "Announcement",
    author: "RAS Media",
    date: "18 July 2026",
  },
  {
    id: 3,
    title: "Quarter Finals Announced",
    slug: "quarter-finals-announced",
    image: gallery9,
    summary:
      "The official quarter-final fixtures have now been released.",
    category: "Fixtures",
    author: "RAS Media",
    date: "16 July 2026",
  },
];
 export const tournamentLegacy = [
  {
    id: 1,
    year: "2025",
    champion: "Diani Heroes",
    runnerUp: "Shimoni FC",
  },
  {
    id: 2,
    year: "2024",
    champion: "Shimoni Rangers",
    runnerUp: "Lunga Lunga FC",
  },
  {
    id: 3,
    year: "2023",
    champion: "Msambweni United",
    runnerUp: "Kinango Stars",
  },
];

export const galleryPreview = [
  {
    id: 1,
    image: gallery1,
    title: "Opening Ceremony",
  },
  {
    id: 2,
    image: gallery2,
    title: "Kick Off Match",
  },
  {
    id: 3,
    image: gallery3,
    title: "Supporters",
  },
  {
    id: 4,
    image: gallery4,
    title: "Champions Celebration",
  },
  {
    id: 5,
    image: gallery5,
    title: "Award Ceremony",
  },
  {
    id: 6,
    image: gallery6,
    title: "Tournament Highlights",
  },
];


export const sponsors = [
  {
    id: 1,
    name: "Rashid Abdallah Foundation",
    logo: rashidFoundation,
    website: "https://rashidabdallahfoundation.org", // Replace if different
    category: "Title Sponsor",
    icon:FaTrophy
  },
  {
    id: 2,
    name: "Shabiki",
    logo: shabiki,
    website: "https://shabiki.com",
    category: "Official Partner",
    icon:FaHandshake
  },
  {
    id: 3,
    name: "Dreamline Bus",
    logo: dreamline,
    website: "https://www.dreamline.co.ke",
    category: "Transport Partner",
    icon:FaBus
  },
  {
    id: 4,
    name: "Safaricom",
    logo: safaricom,
    website: "https://www.safaricom.co.ke",
    category: "Official Sponsor",
    icon:FaMobileAlt
  },
];

export const callToAction = {
  title: "Ready to Experience the Excitement?",

  description:
    "Join us as teams compete for glory in the Rashid Abdallah Supacup. Follow the fixtures, cheer for your favorite team, and become part of the tournament journey.",

  primaryButton: {
    text: "View Fixtures",
    path: "/matches",
  },

  secondaryButton: {
    text: "Contact Us",
    path: "/contact",
  },
};