import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaFutbol,
  FaCloudSun,
  FaStar,
} from "react-icons/fa";

export const getMatchInfo = (team) => {
  const { final } = team;

  return [
    {
      icon: FaCalendarAlt ,
      title: "Match Date",
      value: final.date || "N/A",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: FaClock ,
      title: "Kickoff",
      value: final.kickoff || "N/A",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: FaMapMarkerAlt ,
      title: "Venue",
      value: final.venue || "N/A",
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      icon: FaUsers ,
      title: "Attendance",
      value: final.attendance
        ? final.attendance.toLocaleString()
        : "N/A",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: FaFutbol ,
      title: "Referee",
      value:
        typeof final.referee === "string"
          ? final.referee
          : final.referee?.main || "N/A",
      color: "text-slate-700",
      bg: "bg-slate-100",
    },
    {
      icon: FaCloudSun ,
      title: "Weather",
      value: final.weather || "N/A",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: FaStar ,
      title: "Man of the Match",
      value: final.playerOfTheMatch || "N/A",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];
};