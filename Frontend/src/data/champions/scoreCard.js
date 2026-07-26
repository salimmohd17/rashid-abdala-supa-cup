import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
} from "react-icons/fa";

export const getScoreCard = (team) => {
  const { final } = team;

  return {
    home: {
      logo: team.logo,
      name: team.team,
    },

    away: {
      logo: final.opponentLogo || null,
      name: final.opponent,
    },

    score: final.score,
  };
};

export const getScoreInfo = (team) => {
  const { final } = team;

  return [
    {
      title: "Date",
      value: final.date,
      icon: FaCalendarAlt,
    },
    {
      title: "Venue",
      value: final.venue,
      icon: FaMapMarkerAlt,
    },
    {
      title: "Kickoff",
      value: final.kickoff,
      icon: FaClock,
    },
    {
      title: "Attendance",
      value: final.attendance?.toLocaleString(),
      icon: FaUsers,
    },
  ];
};