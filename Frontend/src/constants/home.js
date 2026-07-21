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
import teamPlaceholder from "../assets/images/logos.jpg";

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


export const heroSlides = [
  {
    id: 1,
    image: gallery2,
    alt: "Rashid Abdallah Super Cup Trophy",
  },
  {
    id: 2,
    image: gallery4,
    alt: "Football Match",
  },
  {
    id: 3,
    image: gallery8,
    alt: "Winning Team Celebration",
  },
  {
    id: 4,
    image: gallery9,
    alt: "Fans Supporting Their Teams",
  },
];
import { FaUsers, FaFutbol, FaTrophy, FaHandshake, FaBus, FaMobileAlt } from "react-icons/fa";

export const tournamentStats = [
  {
    id: 1,
    icon: FaUsers,
    value: 16,
    suffix: "+",
    label: "Teams",
  },
  {
    id: 2,
    icon: FaFutbol,
    value: 48,
    suffix: "",
    label: "Matches",
  },
  {
    id: 3,
    icon: FaUsers,
    value: 500,
    suffix: "+",
    label: "Players",
  },
  {
    id: 4,
    icon: FaUsers,
    value: 10000,
    suffix: "+",
    label: "Fans",
  },
  {
    id: 5,
    icon: FaTrophy,
    value: 15,
    suffix: "+",
    label: "Years",
  },
];
export const tournamentLegacy = [
  {
    id: 1,
    year: "2025",

    champion: {
      name: "Diani Heroes",
      logo: "/teams/diani-heroes.png",
    },

    runnerUp: {
      name: "Shimoni FC",
      logo: "/teams/shimoni.png",
    },

    finalScore: "2 - 1",
    venue: "Ukunda Stadium",
  },

  {
    id: 2,
    year: "2024",

    champion: {
      name: "Shimoni Rangers",
      logo: "/teams/shimoni-rangers.png",
    },

    runnerUp: {
      name: "Lunga Lunga FC",
      logo: "/teams/lunga-lunga.png",
    },

    finalScore: "1 - 0",
    venue: "Msambweni Grounds",
  },

  {
    id: 3,
    year: "2023",

    champion: {
      name: "Msambweni United",
      logo: "/teams/msambweni.png",
    },

    runnerUp: {
      name: "Kinango Stars",
      logo: "/teams/kinango.png",
    },

    finalScore: "3 - 2",
    venue: "Ukunda Grounds",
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
  {
    id:5,
    name:"Arial",
    logo:"arial",
    website:"",
    category:"Official Sponsor",
    icon:FaHandshake
  }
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