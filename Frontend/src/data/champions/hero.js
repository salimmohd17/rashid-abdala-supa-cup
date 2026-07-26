import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export const getHeroInfo = (team) => {
  const { final } = team;

  return [
    {
      title: "Match Date",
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
  ];
};

export const getHeroScore = (team) => ({
  homeLogo: team.logo,
  homeTeam: team.team,
  score: team.final.score,
  awayTeam: team.final.opponent,
  awayLogo: team.final.opponentLogo || null,
});