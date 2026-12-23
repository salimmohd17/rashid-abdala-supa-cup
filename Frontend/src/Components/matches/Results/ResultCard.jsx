import { motion } from "framer-motion";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTrophy,
} from "react-icons/fa";

import { TeamLogo } from "../../Shared";


const statusStyles = {

  Finished:
    "bg-blue-100 text-blue-700",

};



export const ResultCard = ({ result }) => {


  const statusClass =
    statusStyles[result.status] ||
    "bg-slate-100 text-slate-600";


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
        flex
        items-center
        justify-between
        border-b
        border-slate-100
        px-6
        py-4
      ">


        <span className="
          text-sm
          font-bold
          text-slate-700
        ">
          {result.stage}
        </span>



        <span className={`
          rounded-full
          px-3
          py-1
          text-xs
          font-bold
          ${statusClass}
        `}>

          {result.status}

        </span>


      </div>




      {/* Match */}

      <div className="px-6 py-8">


        <div className="
          grid
          grid-cols-3
          items-center
        ">


          {/* Team One */}

          <div className="
            flex
            flex-col
            items-center
          ">


            <TeamLogo
            src={result.teamOne.logo}
            alt={result.teamOne.name}
            variant="result"
          />


            <h3 className="
              mt-4
              text-center
              text-sm
              font-bold
              text-slate-800
            ">

              {result.teamOne.name}

            </h3>


          </div>




          {/* Score */}

          <div className="text-center">


            <div className="
              mx-auto
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              bg-amber-100
              text-xl
              font-black
              text-amber-600
              sm:h-20
              sm:w-20
              sm:text-3xl
            ">

              {result.scoreOne}
              :
              {result.scoreTwo}

            </div>


            <div className="
              mt-3
              flex
              items-center
              justify-center
              gap-2
              text-xs
              font-semibold
              text-slate-500
            ">

              <FaTrophy className="text-amber-500"/>

              Full Time

            </div>


          </div>




          {/* Team Two */}

          <div className="
            flex
            flex-col
            items-center
          ">


            <TeamLogo
              src={result.teamTwo.logo}
              alt={result.teamTwo.name}
            />


            <h3 className="
              mt-4
              text-center
              text-sm
              font-bold
              text-slate-800
            ">

              {result.teamTwo.name}

            </h3>


          </div>



        </div>


      </div>





      {/* Footer */}

      <div className="
        space-y-3
        border-t
        border-slate-100
        px-6
        py-5
        text-sm
        text-slate-600
      ">


        <div className="
          flex
          items-center
          gap-3
        ">

          <FaCalendarAlt className="text-amber-500"/>

          {result.date}

        </div>



        <div className="
          flex
          items-center
          gap-3
        ">

          <FaMapMarkerAlt className="text-amber-500"/>

          {result.venue}

        </div>


      </div>


    </motion.article>

  );

};