import { motion } from "framer-motion";

import {
  Badge,
  TeamLogo,
} from "../../Shared";

import {
  FaMedal,
} from "react-icons/fa";

export const StatisticsRow = ({
  player,
  position,
  statKey,
  statColor,
}) => {

  const medalColor =
    position === 1
      ? "text-yellow-500"
      : position === 2
      ? "text-slate-400"
      : position === 3
      ? "text-amber-700"
      : "text-slate-500";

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

      className="
        border-b
        border-slate-100
        transition-all
        duration-300
        hover:bg-slate-50
      "

    >

      {/* Ranking */}

      <td className="px-5 py-5">

        <div className="flex items-center gap-3">

          {position <= 3 ? (

            <FaMedal
              className={`text-xl ${medalColor}`}
            />

          ) : (

            <div
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                bg-slate-100
                font-bold
              "
            >

              {position}

            </div>

          )}

        </div>

      </td>

      {/* Player */}

      <td className="px-5 py-5">

        <div className="flex items-center gap-4">

          <img
            src={player.photo}
            alt={player.player}
            className="
              h-11
              w-11
              rounded-full
              border-2
              border-slate-200
              object-cover
            "
          />

          <div>

            <h4
              className="
                font-semibold
                text-slate-900
              "
            >

              {player.player}

            </h4>

            <p
              className="
                text-sm
                text-slate-500
              "
            >

              {player.position}

            </p>

          </div>

        </div>

      </td>

      {/* Team */}

<td className="px-5 py-5">

  <div className="flex items-center gap-3">

                  <TeamLogo
                    src={player.logo}
                    alt={player.team}
                    variant="team"
                    size="sm"
                  />

                  <span
                    className="
                      font-medium
                      text-slate-700
                    "
                  >
                    {player.team}
                  </span>

                </div>

              </td>

      {/* Matches */}

      <td className="px-4 py-5 text-center">

        {player.matches}

      </td>

      {/* Statistic */}

      <td className="px-5 py-5 text-center">

        <Badge
          className={`
            px-4
            py-1.5
            font-bold

            ${statColor}
          `}
        >

          {player[statKey]}

        </Badge>

      </td>

    </motion.tr>

  );

};