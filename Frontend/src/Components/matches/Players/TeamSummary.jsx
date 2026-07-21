import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaUserTie,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

import { TeamLogo } from "../../Shared";

export const TeamSummary = ({ team }) => {

  return (

    <motion.section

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
        duration: .5,
      }}

      className="mt-14"

    >

      <h2 className="mb-8 text-3xl font-black text-slate-900">

        Team Information

      </h2>

      <div
        className="
          rounded-3xl
          border
          border-slate-200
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
            lg:justify-between
          "
        >

          {/* Left */}

          <div
            className="
              flex
              flex-col
              items-center
              text-center
              lg:flex-row
              lg:text-left
              gap-6
            "
          >

            <TeamLogo

              src={team.logo}

              alt={team.name}

              size="xl"

            />

            <div>

              <h3
                className="
                  text-3xl
                  font-black
                  text-slate-900
                "
              >

                {team.name}

              </h3>

              <div className="mt-5 space-y-3">

                <div className="flex items-center gap-3">

                  <FaUserTie className="text-amber-500" />

                  <span>{team.coach}</span>

                </div>

                <div className="flex items-center gap-3">

                  <FaMapMarkerAlt className="text-amber-500" />

                  <span>{team.homeGround}</span>

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <NavLink

            to={`/matches/teams/${team.id}`}

            className="
              group
              flex
              items-center
              gap-3
              rounded-xl
              bg-amber-500
              px-6
              py-4
              font-semibold
              text-white
              transition
              hover:bg-amber-600
            "

          >

            View Team

            <FaArrowRight
              className="
                transition
                group-hover:translate-x-1
              "
            />

          </NavLink>

        </div>

      </div>

    </motion.section>

  );

};