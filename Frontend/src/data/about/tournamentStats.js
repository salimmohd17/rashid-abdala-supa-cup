import {
  FaCalendarAlt,
  FaFire,
  FaFutbol,
  FaShieldAlt,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";

export const tournamentStats = [
  {
    id: 1,
    icon: FaCalendarAlt,
    value: 5,
    label: "Tournament Editions",
  },

  {
    id: 2,
    icon: FaShieldAlt,
    value: 24,
    suffix: "+",
    label: "Teams Participated",
  },

  {
    id: 3,
    icon: FaUsers,
    value: 420,
    suffix: "+",
    label: "Players Registered",
  },

  {
    id: 4,
    icon: FaFutbol,
    value: 286,
    suffix: "+",
    label: "Goals Scored",
  },

  {
    id: 5,
    icon: FaFire,
    value: 72,
    suffix: "+",
    label: "Matches Played",
  },

  {
    id: 6,
    icon: FaTrophy,
    value: 5,
    label: "Champions Crowned",
  },
];