import {
  FaUser,
  FaTshirt,
} from "react-icons/fa";

export const getLineups = (team) => {
  const { lineups } = team;

  return {
    home: (lineups?.home || []).map((player) => ({
      ...player,
      icon: FaUser,
      badgeIcon: FaTshirt,
    })),

    away: (lineups?.away || []).map((player) => ({
      ...player,
      icon: FaUser,
      badgeIcon: FaTshirt,
    })),
  };
};