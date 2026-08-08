import gallery1 from "../assets/images/gallery/gallery1.jpg";
import gallery2 from "../assets/images/gallery/gallery2.jpg";
import gallery3 from "../assets/images/gallery/gallery3.jpg";
import gallery4 from "../assets/images/gallery/gallery4.jpg";
import gallery5 from "../assets/images/gallery/gallery5.jpg";
import gallery6 from "../assets/images/gallery/gallery6.jpg";
import gallery7 from "../assets/images/gallery/gallery7.jpg";
import gallery8 from "../assets/images/gallery/gallery8.jpg";
import gallery9 from "../assets/images/gallery/gallery9.jpg";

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
import { FaUsers, FaFutbol, FaTrophy } from "react-icons/fa";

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