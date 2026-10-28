import { motion } from "framer-motion";
import { FaCalendarAlt } from "react-icons/fa";

import { fixtures as staticFixtures } from "../../../data/matches";
import { useTournament } from "../../../context/TournamentContext";

import { SectionHeader } from "../../Shared";
import { FixtureGrid } from ".";

export const Fixtures = () => {
  const { matches: contextMatches } = useTournament();

  const activeFixtures = contextMatches
    ? contextMatches.filter((m) => m.status === "Upcoming" || m.status === "Scheduled")
    : staticFixtures;

  const groupedFixtures = activeFixtures.reduce((groups, fixture) => {
    if (!groups[fixture.date]) {
      groups[fixture.date] = [];
    }

    groups[fixture.date].push(fixture);

    return groups;
  }, {});

  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-slate-50 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title="Match Fixtures"
          description="Stay updated with all upcoming Rashid Abdalla Super Cup matches, including fixtures, kickoff times and venues."
        />

        <div className="mt-14 space-y-16">
          {Object.entries(groupedFixtures).map(([date, matches]) => (
            <motion.section
              key={date}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Date Heading */}
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                  <FaCalendarAlt className="text-lg text-amber-500" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
                    {date}
                  </h2>

                  <p className="text-sm text-slate-500">
                    {matches.length} Match{matches.length > 1 && "es"}
                  </p>
                </div>

                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <FixtureGrid fixtures={matches} />
            </motion.section>
          ))}
        </div>
      </div>
    </motion.section>
  );
};