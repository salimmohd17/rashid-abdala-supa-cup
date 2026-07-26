import {
  FaStar,
  FaFutbol,
  FaHandsHelping,
  FaShieldAlt,
} from "react-icons/fa";

export const getAwards = (team) => {
  return [
    {
      title: "Player of the Match",
      value: team.final?.playerOfTheMatch || "Not Available",
      icon: FaStar,
      color: "text-amber-500",
      bg: "bg-amber-100",
    },
    {
      title: "Top Scorer",
      value: team.topScorer?.name || "Not Available",
      icon: FaFutbol,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Top Assist",
      value: team.topAssist?.name || "Not Available",
      icon: FaHandsHelping,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Best Goalkeeper",
      value: team.bestGoalkeeper?.name || "Not Available",
      icon: FaShieldAlt,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];
};