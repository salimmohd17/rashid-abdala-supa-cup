import {
  FaCalendarAlt,
  FaFutbol,
  FaTrophy,
} from "react-icons/fa";

import { PageHero } from "../Shared";

export const MatchesHero = () => {
  const features = [
    {
      icon: <FaCalendarAlt />,
      title: "Fixtures",
    },
    {
      icon: <FaFutbol />,
      title: "Results",
    },
    {
      icon: <FaTrophy />,
      title: "Statistics",
    },
  ];

  return (
    <PageHero
      badge="Rashid Abdalla Supacup"
      title="Tournament Matches"
      description="Stay updated with every fixture, match result, team performance, player statistics, standings and tournament highlights from the Rashid Abdalla Supacup."
      backgroundImage="/images/heroes/matches.jpg"
    >
      <div className="mt-10 flex flex-wrap justify-center gap-4">

        {features.map((item) => (
          <div
            key={item.title}
            className="
              flex
              items-center
              gap-3
              rounded-xl
              bg-white/10
              px-5
              py-3
              backdrop-blur-sm
              transition
              hover:scale-105
            "
          >
            <span className="text-lg text-amber-400">
              {item.icon}
            </span>

            <span className="font-bold text-white">
              {item.title}
            </span>
          </div>
        ))}

      </div>
    </PageHero>
  );
};

export default MatchesHero;