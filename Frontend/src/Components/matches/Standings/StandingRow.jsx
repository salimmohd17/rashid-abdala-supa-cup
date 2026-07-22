import { motion } from "framer-motion";

import {
  Badge,
  TeamLogo,
} from "../../Shared";

import {
  getStandingIndicatorColor,
  getStandingRowColor,
} from "../../../utils/standings";
import { standings } from "../../../data";

export const StandingsRow = ({
  team,
  position,
  status,
}) => {

  const rowColor =
    getStandingRowColor(status);

  const indicatorColor =
    getStandingIndicatorColor(status);

  return (

    <motion.tr

      initial={{
        opacity: 0,
        y: 10,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
      }}

      transition={{
        duration: .3,
      }}

      className={`
        border-b
        border-slate-100
        transition-all
        duration-300
        hover:bg-slate-50

        ${rowColor}
      `}

    >

      {/* Position */}

      <td className="px-5 py-5">

        <div className="flex items-center gap-4">

          <div
            className={`
              h-10
              w-1.5
              rounded-full

              ${indicatorColor}
            `}
          />

          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-slate-100
              font-bold
              text-slate-800
            "
          >

            {position}

          </div>

        </div>

      </td>

      {/* Team */}

      <td className="px-5 py-5">

        <div className="flex items-center gap-4">

          <TeamLogo
              src={team.logo}
              alt={team.team}
              size="sm"
              variant="standings"
            />

          <span
            className="
              whitespace-nowrap
              font-semibold
              text-slate-900
            "
          >

            {team.team}

          </span>

        </div>

      </td>

      <td className="px-4 py-5 text-center">
        {team.played}
      </td>

      <td className="px-4 py-5 text-center">
        {team.wins}
      </td>

      <td className="px-4 py-5 text-center">
        {team.draws}
      </td>

      <td className="px-4 py-5 text-center">
        {team.losses}
      </td>

      <td className="px-4 py-5 text-center">
        {team.goalsFor}
      </td>

      <td className="px-4 py-5 text-center">
        {team.goalsAgainst}
      </td>

      {/* Goal Difference */}

      <td
        className={`
          px-4
          py-5
          text-center
          font-bold

          ${
            team.goalDifference > 0
              ? "text-green-600"
              : team.goalDifference < 0
              ? "text-red-600"
              : "text-slate-600"
          }
        `}
      >

        {team.goalDifference > 0
          ? `+${team.goalDifference}`
          : team.goalDifference}

      </td>

      {/* Points */}

      <td className="px-5 py-5 text-center">

        <Badge
          className="
            bg-amber-500
            px-4
            py-1.5
            font-bold
            text-white
          "
        >

          {team.points}

        </Badge>

      </td>

      {/* Recent Form */}

      <td className="px-5 py-5">

        <div className="flex justify-center gap-2">

          {team.form.map((match, index) => (

            <span

              key={index}

              className={`
                h-3.5
                w-3.5
                rounded-full

                ${
                  match === "W"
                    ? "bg-green-500"
                    : match === "D"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }
              `}

              title={
                match === "W"
                  ? "Win"
                  : match === "D"
                  ? "Draw"
                  : "Loss"
              }

            />

          ))}

        </div>

      </td>

    </motion.tr>

  );

};