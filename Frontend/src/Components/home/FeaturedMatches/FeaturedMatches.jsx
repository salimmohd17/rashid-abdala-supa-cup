import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";

import { fixtures as staticFixtures } from "../../../data/matches";
import { useTournament } from "../../../context/TournamentContext";

import { SectionHeader } from "../../Shared";
import { MatchCard } from ".";

export const FeaturedMatches = () => {
  const { matches: contextMatches } = useTournament();

  const activeFixtures = contextMatches
    ? contextMatches.filter((m) => m.status === "Upcoming" || m.status === "Scheduled")
    : staticFixtures;

  const featuredFixtures = activeFixtures.slice(0, 3);

  return (
    <motion.section
      className="bg-slate-50 py-20"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title="Featured Matches"
          description="Catch the biggest upcoming fixtures of the Rashid Abdallah Super Cup and never miss the action."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featuredFixtures.map((match, index) => (
            <MatchCard
              key={match.id}
              match={match}
              index={index}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/matches/fixtures"
            className="group inline-flex items-center gap-3 rounded-xl bg-amber-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-600"
          >
            View All Fixtures
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
};