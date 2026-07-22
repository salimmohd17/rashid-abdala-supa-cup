import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaArrowRight,
  FaFutbol,
  FaStar,
} from "react-icons/fa";

import { TeamLogo } from "../../Shared";

export const PlayerCard = ({ player }) => {
  const {
    id,
    name,
    photo,
    position,
    jersey,
    team,
    statistics,
  } = player;

  return (
    <motion.article
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
        hover:shadow-xl
      "
    >
      {/* Header */}

      <div
        className="
          bg-gradient-to-br
          from-amber-50
          to-white
          px-6
          py-8
          text-center
        "
      >
        <img
          src={photo}
          alt={name}
          onError={(e) => {
            e.target.src =
              "/images/players/placeholder-player.jpg";
          }}
          className="
            mx-auto
            h-28
            w-28
            rounded-full
            border-4
            border-white
            object-cover
            shadow-lg
          "
        />

        <h3
          className="
            mt-5
            text-xl
            font-black
            text-slate-900
          "
        >
          {name}
        </h3>

        <span
          className="
            mt-2
            inline-block
            rounded-full
            bg-amber-100
            px-4
            py-1
            text-sm
            font-semibold
            text-amber-700
          "
        >
          {position}
        </span>

        {/* Team */}

        <div
          className="
            mt-5
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <TeamLogo
            src={team.logo}
            alt={team.name}
            size="sm"
            variant="team"
          />

          <span
            className="
              font-semibold
              text-slate-700
            "
          >
            {team.name}
          </span>
        </div>
      </div>

      {/* Statistics */}

      <div
        className="
          grid
          grid-cols-3
          divide-x
          divide-slate-200
          border-y
          border-slate-100
        "
      >
        <div className="py-5 text-center">
          <p
            className="
              text-2xl
              font-black
              text-amber-600
            "
          >
            #{jersey}
          </p>

          <p
            className="
              mt-1
              text-xs
              uppercase
              tracking-wide
              text-slate-500
            "
          >
            Jersey
          </p>
        </div>

        <div className="py-5 text-center">
          <div className="flex justify-center">
            <FaFutbol className="text-xl text-amber-500" />
          </div>

          <p
            className="
              mt-2
              text-2xl
              font-black
              text-slate-900
            "
          >
            {statistics.goals ?? 0}
          </p>

          <p
            className="
              text-xs
              uppercase
              tracking-wide
              text-slate-500
            "
          >
            Goals
          </p>
        </div>

        <div className="py-5 text-center">
          <div className="flex justify-center">
            <FaStar className="text-xl text-amber-500" />
          </div>

          <p
            className="
              mt-2
              text-2xl
              font-black
              text-slate-900
            "
          >
            {statistics.rating ?? "-"}
          </p>

          <p
            className="
              text-xs
              uppercase
              tracking-wide
              text-slate-500
            "
          >
            Rating
          </p>
        </div>
      </div>

      {/* Footer */}

      <div className="p-6">
        <NavLink
          to={`/matches/players/${id}`}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-xl
            bg-amber-500
            px-6
            py-3.5
            text-sm
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-amber-600
          "
        >
          View Profile

          <FaArrowRight
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />
        </NavLink>
      </div>
    </motion.article>
  );
};