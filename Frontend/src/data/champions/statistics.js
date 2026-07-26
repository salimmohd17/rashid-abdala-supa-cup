import {
  FaFutbol,
  FaBullseye,
  FaShieldAlt,
  FaExchangeAlt,
} from "react-icons/fa";

export const getStatistics = (team) => {
  const stats = team.matchStatistics || [];

  const getValue = (label) =>
    stats.find((item) => item.label === label)?.home ?? "-";

  return [
    {
      title: "Possession",
      value: getValue("Possession"),
      icon: FaShieldAlt,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Shots",
      value: getValue("Shots"),
      icon: FaBullseye,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Shots On Target",
      value: getValue("Shots On Target"),
      icon: FaFutbol,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Corners",
      value: getValue("Corners"),
      icon: FaExchangeAlt,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];
};

export const getComparisonStats = (team) => team.matchStatistics || [];