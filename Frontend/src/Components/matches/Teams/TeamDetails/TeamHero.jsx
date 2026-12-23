import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUserTie,
  FaFutbol,
  FaArrowLeft,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import { TeamLogo } from "../../../Shared";

export const TeamHero = ({ team }) => {
  return (
    <section
      className="
        relative
        overflow-hidden
        rounded-3xl
        bg-gradient-to-r
        from-slate-900
        via-slate-800
        to-slate-900
        p-8
        text-white
        shadow-xl
      "
    >
      {/* Background Decoration */}

      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      {/* Back Button */}

      <Link
        to="/matches/teams"
        className="
          inline-flex
          items-center
          gap-2
          rounded-lg
          bg-white/10
          px-4
          py-2
          text-sm
          transition
          hover:bg-white/20
        "
      >
        <FaArrowLeft />

        Back to Teams
      </Link>

      {/* Hero */}

      <div
        className="
          mt-8
          flex
          flex-col
          items-center
          gap-8
          lg:flex-row
          lg:items-center
        "
      >
        {/* Logo */}

        <TeamLogo
          src={team.logo}
          alt={team.name}
          size="2xl"
        />

        {/* Content */}

        <div className="flex-1">

          <span
            className="
              inline-block
              rounded-full
              bg-amber-500
              px-4
              py-1
              text-sm
              font-semibold
            "
          >
            {team.nickname}
          </span>

          <h1
            className="
              mt-4
              text-3xl
              font-black
              sm:text-4xl
              md:text-5xl
            "
          >
            {team.name}
          </h1>

          <p
            className="
              mt-3
              text-lg
              italic
              text-slate-300
            "
          >
            "{team.clubMotto}"
          </p>

          <p
            className="
              mt-6
              max-w-3xl
              leading-8
              text-slate-300
            "
          >
            {team.description}
          </p>

          {/* Information */}

          <div
            className="
              mt-8
              grid
              gap-5
              md:grid-cols-2
            "
          >
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-amber-400" />

              <span>{team.location}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaFutbol className="text-amber-400" />

              <span>{team.homeGround}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaUserTie className="text-amber-400" />

              <span>{team.coach}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-amber-400" />

              <span>Founded {team.founded}</span>
            </div>
          </div>

          {/* Club Colours */}

          <div className="mt-8">

            <h3 className="mb-3 font-semibold">
              Club Colours
            </h3>

            <div className="flex gap-3">

              {team.colors.map((color) => (

                <span
                  key={color}
                  className="
                    rounded-full
                    bg-white/10
                    px-4
                    py-2
                    text-sm
                  "
                >
                  {color}
                </span>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}