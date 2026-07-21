import { motion } from "framer-motion";

import { ResponsiveTable } from "../../Shared";

import { sortStatistics } from "../../../utils/statistics";

import { StatisticsRow } from ".";

export const StatisticsTable = ({
  data,
  statKey,
  statLabel,
  statColor,
}) => {

  const players = sortStatistics(data, statKey);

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
            border-b
            border-slate-200
            bg-slate-100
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

            <th className="px-5 py-4 text-left">

              #

            </th>

            <th className="px-5 py-4 text-left">

              Player

            </th>

            <th className="px-5 py-4 text-left">

              Team

            </th>

            <th className="px-4 py-4 text-center">

              MP

            </th>

            <th
              className="
                bg-amber-50
                px-5
                py-4
                text-center
                font-black
              "
            >

              {statLabel}

            </th>

          </tr>

        </thead>

        <tbody>

          {players.map((player, index) => (

            <StatisticsRow

              key={player.id}

              player={player}

              position={index + 1}

              statKey={statKey}

              statColor={statColor}

            />

          ))}

        </tbody>

      </ResponsiveTable>

    </motion.div>

  );

};