import {
  FaFutbol,
  FaExchangeAlt,
  FaSquare,
  FaFlag,
  FaStopwatch,
} from "react-icons/fa";

const eventIcons = {
  goal: FaFutbol,
  substitution: FaExchangeAlt,
  yellowCard: FaSquare,
  redCard: FaSquare,
  penalty: FaFlag,
  fullTime: FaStopwatch,
  default: FaFlag,
};

const eventColors = {
  goal: "bg-green-100 text-green-600",
  substitution: "bg-blue-100 text-blue-600",
  yellowCard: "bg-yellow-100 text-yellow-600",
  redCard: "bg-red-100 text-red-600",
  penalty: "bg-purple-100 text-purple-600",
  fullTime: "bg-slate-100 text-slate-700",
  default: "bg-slate-100 text-slate-600",
};

export const getTimeline = (team) => {
  return (team.timeline || []).map((event) => ({
    ...event,
    icon: eventIcons[event.type] || eventIcons.default,
    color: eventColors[event.type] || eventColors.default,
  }));
};