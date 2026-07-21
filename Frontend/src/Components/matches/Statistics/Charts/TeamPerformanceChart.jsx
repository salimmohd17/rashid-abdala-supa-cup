import { useState } from "react";
import { motion } from "framer-motion";

import { TeamLogo } from "../../../Shared";

export const TeamPerformanceChart = ({ standings = [] }) => {
  const [showAll, setShowAll] = useState(false);

  const teams = standings
    .flatMap((group) => group.teams)
    .sort((a, b) => b.points - a.points);

  const displayedTeams = showAll
    ? teams
    : teams.slice(0, 8);

  const maxWins = Math.max(
    ...teams.map((team) => team.wins),
    1
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">

      {/* Chart */}

      <div className="overflow-x-auto">

        <div className="flex h-96 min-w-max items-end gap-3">

          {displayedTeams.map((team, index) => (

            <motion.div
              key={team.id}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              className="flex w-12 flex-col items-center"
            >

              {/* Wins */}

              <span className="mb-2 text-sm font-bold text-slate-700">
                {team.wins}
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
                      (team.wins / maxWins) * 220,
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
                    bg-green-500
                    hover:bg-green-600
                  "
                />

              </div>

              {/* Logo */}

              <div className="mt-3">

                <TeamLogo
                  src={team.logo}
                  alt={team.team}
                  size="sm"
                />

              </div>

              {/* Team */}

              <span
                className="
                  mt-2
                  w-16
                  truncate
                  text-center
                  text-[10px]
                  font-medium
                  text-slate-700
                "
                title={team.team}
              >
                {team.team}
              </span>

              {/* Record */}

              <div
                className="
                  mt-3
                  rounded-lg
                  bg-white
                  px-2
                  py-1
                  text-[10px]
                  shadow-sm
                "
              >

                <div className="text-green-600 font-semibold">
                  W {team.wins}
                </div>

                <div className="text-yellow-500 font-semibold">
                  D {team.draws}
                </div>

                <div className="text-red-500 font-semibold">
                  L {team.losses}
                </div>

              </div>

              {/* Points */}

              <div
                className="
                  mt-2
                  rounded-full
                  bg-slate-900
                  px-3
                  py-1
                  text-[10px]
                  font-bold
                  text-white
                "
              >

                {team.points} Pts

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Button */}

      {teams.length > 8 && (

        <div className="mt-8 flex justify-center">

          <button
            onClick={() => setShowAll(!showAll)}
            className="
              rounded-xl
              bg-green-600
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-green-700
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