export const tournament = {
  name: "Rashid Abdalla Supacup",
  edition: "2026",
  county: "Kwale",
};
import {
  FaUsers,
  FaFutbol,
  FaTrophy,
  FaRunning,
  FaMedal,
} from "react-icons/fa";

export const tournamentStats = [
  {
    id: 1,
    icon: FaUsers,
    value: 24,
    suffix: "",
    label: "Teams",
  },
  {
    id: 2,
    icon: FaRunning,
    value: 180,
    suffix: "+",
    label: "Players",
  },
  {
    id: 3,
    icon: FaFutbol,
    value: 50,
    suffix: "+",
    label: "Matches",
  },
  {
    id: 4,
    icon: FaMedal,
    value: 1,
    suffix: "",
    label: "Champion",
  },
  {
    id: 5,
    icon: FaTrophy,
    value: 1000000,
    suffix: "",
    label: "Prize Pool",
  },
];