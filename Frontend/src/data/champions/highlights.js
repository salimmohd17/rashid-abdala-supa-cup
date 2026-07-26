import {
  FaPlayCircle,
  FaVideo,
  FaClock,
} from "react-icons/fa";

export const getHighlights = (team) => {
  return (team.highlights || []).map((highlight) => ({
    ...highlight,
    icon: FaPlayCircle,
    badgeIcon: FaVideo,
    timeIcon: FaClock,
  }));
};