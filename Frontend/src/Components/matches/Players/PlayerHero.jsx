import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import { FaArrowLeft, FaHashtag } from "react-icons/fa";

import { TeamLogo } from "../../Shared";

export const PlayerHero = ({ player }) => {

  return (

    <section className="mb-12">

      {/* Back Button */}

      <NavLink
        to="/matches/players"
        className="
          mb-8
          inline-flex
          items-center
          gap-2
          rounded-xl
          border
          border-slate-200
          bg-white
          px-5
          py-3
          font-semibold
          text-slate-700
          transition
          hover:border-amber-500
          hover:text-amber-600
        "
      >
        <FaArrowLeft />
        Back to Players
      </NavLink>

      <motion.div

        initial={{
          opacity: 0,
          y: 40,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: .6,
        }}

        className="
          rounded-3xl
          bg-white
          p-8
          shadow-sm
        "

      >

        <div
          className="
            flex
            flex-col
            items-center
            gap-8
            lg:flex-row
          "
        >

          {/* Photo */}

          <img
            src={player.photo}
            alt={player.name}
            className="
              h-52
              w-52
              rounded-full
              border-4
              border-amber-100
              object-cover
              shadow-lg
            "
          />

          {/* Player */}

          <div className="flex-1">

            <span
              className="
                inline-block
                rounded-full
                bg-amber-100
                px-4
                py-2
                text-sm
                font-semibold
                text-amber-700
              "
            >
              {player.position}
            </span>

            <h1
              className="
                mt-4
                text-3xl
                font-black
                text-slate-900
                sm:text-5xl
              "
            >
              {player.name}
            </h1>

            <div
              className="
                mt-6
                flex
                items-center
                gap-3
              "
            >

              <TeamLogo

                src={player.team.logo}

                alt={player.team.name}

                size="md"

              />

              <span
                className="
                  text-xl
                  font-semibold
                "
              >
                {player.team.name}
              </span>

            </div>

          </div>

          {/* Jersey */}

          <div
            className="
              flex
              h-40
              w-40
              flex-col
              items-center
              justify-center
              rounded-3xl
              bg-amber-500
              text-white
            "
          >

            <FaHashtag className="text-2xl" />

            <h2
              className="
                mt-3
                text-6xl
                font-black
              "
            >
              {player.jersey}
            </h2>

            <span className="mt-2 font-semibold">
              Jersey Number
            </span>

          </div>

        </div>

      </motion.div>

    </section>

  );

};