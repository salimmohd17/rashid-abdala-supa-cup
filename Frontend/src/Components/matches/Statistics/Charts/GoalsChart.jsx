import { useState } from "react";
import { motion } from "framer-motion";

import { TeamLogo } from "../../../Shared";

export const GoalsChart = ({ results = [] }) => {
  const [showAll, setShowAll] = useState(false);

  const teams = {};

  results.forEach((match) => {
    const { teamOne, teamTwo, scoreOne, scoreTwo } = match;

    teams[teamOne.name] = {
      name: teamOne.name,
      logo: teamOne.logo,
      goals: (teams[teamOne.name]?.goals || 0) + scoreOne,
    };

    teams[teamTwo.name] = {
      name: teamTwo.name,
      logo: teamTwo.logo,
      goals: (teams[teamTwo.name]?.goals || 0) + scoreTwo,
    };
  });

  const sortedTeams = Object.values(teams).sort(
    (a, b) => b.goals - a.goals
  );

  const displayedTeams = showAll
    ? sortedTeams
    : sortedTeams.slice(0, 8);

  const maxGoals = Math.max(
    ...sortedTeams.map((team) => team.goals),
    1
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">

      {/* Chart */}

      <div className="overflow-x-auto">

        <div className="flex h-80 min-w-max items-end gap-3">

          {displayedTeams.map((team, index) => (

            <motion.div
              key={team.name}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="flex w-10 flex-col items-center"
            >

              {/* Goals */}

              <span className="mb-2 text-sm font-bold text-slate-700">
                {team.goals}
              </span>

              {/* Bar */}

              <div
                className="flex items-end"
                style={{ height: "220px" }}
              >

                <motion.div
                  initial={{
                    height: 0,
                  }}
                  whileInView={{
                    height:
                      (team.goals / maxGoals) * 220,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  className="
                    w-6
                    rounded-t-lg
                    bg-amber-500
                    hover:bg-amber-600
                  "
                />

              </div>

              {/* Logo */}

              <div className="mt-3">

                <TeamLogo
                  src={team.logo}
                  alt={team.name}
                  size="sm"
                />

              </div>

              {/* Team */}

              <span
                className="
                  mt-2
                  w-14
                  truncate
                  text-center
                  text-[10px]
                  font-medium
                  text-slate-600
                "
                title={team.name}
              >
                {team.name}
              </span>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Footer */}

      {sortedTeams.length > 8 && (

        <div className="mt-8 flex justify-center">

          <button
            onClick={() => setShowAll(!showAll)}
            className="
              rounded-xl
              bg-amber-500
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-amber-600
            "
          >

            {showAll
              ? "Show Top 8"
              : "View All Teams"}

          </button>

        </div>

      )}

    </div>
  );
};