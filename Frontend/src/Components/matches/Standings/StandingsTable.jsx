import { motion } from "framer-motion";

import { ResponsiveTable } from "../../Shared";

import {
  sortStandings,
  getStandingStatus,
} from "../../../utils/standings";

import { StandingsRow } from ".";

export const StandingsTable = ({ teams }) => {

  const sortedTeams = sortStandings(teams);

  return (

    <motion.div

      initial={{
        opacity: 0,
      }}

      whileInView={{
        opacity: 1,
      }}

      viewport={{
        once: true,
      }}

      transition={{
        duration: .4,
      }}

    >

      <ResponsiveTable>

        <thead
          className="
            sticky
            top-0
            z-10
            bg-slate-100
            border-b
            border-slate-200
          "
        >

          <tr
            className="
              text-xs
              font-bold
              uppercase
              tracking-wider
              text-slate-600
            "
          >

            <th className="px-5 py-4 text-left">Pos</th>

            <th className="px-5 py-4 text-left">Team</th>

            <th className="px-4 py-4 text-center">MP</th>

            <th className="px-4 py-4 text-center">W</th>

            <th className="px-4 py-4 text-center">D</th>

            <th className="px-4 py-4 text-center">L</th>

            <th className="px-4 py-4 text-center">GF</th>

            <th className="px-4 py-4 text-center">GA</th>

            <th className="px-4 py-4 text-center">GD</th>

            <th
              className="
                bg-amber-50
                px-5
                py-4
                text-center
                font-black
                text-amber-700
              "
            >
              PTS
            </th>

            <th className="px-5 py-4 text-center">
              FORM
            </th>

          </tr>

        </thead>

        <tbody>

          {sortedTeams.map((team, index) => (

            <StandingsRow

              key={team.id}

              team={team}

              position={index + 1}

              status={getStandingStatus(
                index,
                sortedTeams.length
              )}

            />

          ))}

        </tbody>

      </ResponsiveTable>

    </motion.div>

  );

};