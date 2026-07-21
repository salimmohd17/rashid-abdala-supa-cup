import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import {
  FaUserTie,
  FaMapMarkerAlt,
  FaUsers,
  FaFutbol,
  FaArrowRight,
} from "react-icons/fa";

import { TeamLogo } from "../../Shared";


export const TeamCard = ({ team }) => {


  const {
    name,
    logo,
    coach,
    homeGround,
    founded,
    players,
    matches,
  } = team;



  return (

    <motion.article

      whileHover={{
        y: -6,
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
      "

    >



      {/* Header */}

      <div className="
        border-b
        border-slate-100
        px-6
        py-8
        text-center
      ">


        <div className="flex justify-center">

          <TeamLogo
            src={team.logo}
            alt={team.name}
            size="lg"
            variant="team"
          />

        </div>



        <h3 className="
          mt-5
          text-2xl
          font-black
          text-slate-900
        ">

          {name}

        </h3>



        <p className="
          mt-1
          text-sm
          text-slate-500
        ">

          Established {founded}

        </p>


      </div>




      {/* Details */}

      <div className="
        space-y-5
        px-6
        py-6
        text-sm
        text-slate-600
      ">


        <div className="flex items-center gap-3">

          <FaUserTie className="text-amber-500"/>

          <span>
            Coach: {coach}
          </span>

        </div>



        <div className="flex items-center gap-3">

          <FaMapMarkerAlt className="text-amber-500"/>

          <span>
            {homeGround}
          </span>

        </div>



        <div className="flex items-center gap-3">

          <FaUsers className="text-amber-500"/>

          <span>
            {players} Players
          </span>

        </div>



        <div className="flex items-center gap-3">

          <FaFutbol className="text-amber-500"/>

          <span>
            {matches} Tournament Matches
          </span>

        </div>


      </div>





      {/* Action */}

      <div className="
        border-t
        border-slate-100
        px-6
        py-5
      ">


        <NavLink

            to={`/matches/teams/${team.id}`}

            className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-amber-500
            py-3
            font-semibold
            text-white
            transition
            hover:bg-amber-600
            "

            >

            View Team

            <FaArrowRight
            className="
            transition-transform
            group-hover:translate-x-1
            "
            />

            </NavLink>

      </div>


    </motion.article>

  );

};