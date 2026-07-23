import { useNavigate } from "react-router-dom";

import {
  FaUsers,
  FaChalkboardTeacher,
  FaFutbol,
  FaShieldAlt,
} from "react-icons/fa";



export const TeamOfTournamentCard = ({ team }) => {

  const navigate = useNavigate();


  if (!team) return null;



  return (

    <article
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        border
        border-slate-200
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
    >



      {/* Cover */}

      <div className="relative h-60">


        <img
          src={team.coverImage || team.image}
          alt={team.name}
          className="w-full h-full object-cover"
        />


        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />



        <span
          className="
            absolute
            top-5
            left-5
            bg-amber-500
            text-white
            px-4
            py-2
            rounded-full
            text-xs
            font-bold
            uppercase
          "
        >
          {team.year} Best XI
        </span>




        <div className="absolute bottom-5 left-5">

          <h2 className="text-3xl font-black text-white">
            {team.name}
          </h2>


          <p className="text-slate-200">
            {team.subtitle}
          </p>


        </div>


      </div>




      {/* Logo */}

      <div className="flex justify-center -mt-14 relative z-10">

        <div className="rounded-full bg-white p-2 shadow-xl">


          <img
            src={team.logo || team.image}
            alt={team.name}
            className="
              w-28
              h-28
              rounded-full
              object-cover
            "
          />


        </div>


      </div>





      <div className="px-7 pt-6 pb-8">


        <h3 className="text-center text-2xl font-black text-slate-800">
          Team of the Tournament
        </h3>


        <p className="mt-2 text-center italic text-amber-500">
          "{team.slogan}"
        </p>



        <p className="mt-5 text-center leading-7 text-slate-600">
          {team.description}
        </p>





        <div className="mt-8 space-y-4">


          <Info
            icon={<FaShieldAlt />}
            label="Formation"
            value={team.formation}
          />


          <Info
            icon={<FaUsers />}
            label="Players"
            value={team.players}
          />


          <Info
            icon={<FaFutbol />}
            label="Clubs"
            value={team.clubs}
          />


          <Info
            icon={<FaChalkboardTeacher />}
            label="Coach"
            value={team.coach}
          />



        </div>





        <div
          className="
            mt-8
            rounded-2xl
            bg-gradient-to-r
            from-amber-500
            to-orange-500
            p-6
            text-white
          "
        >

          <p className="text-sm text-white/70">
            Formation
          </p>


          <h3 className="text-5xl font-black">
            {team.formation}
          </h3>


        </div>






        <button
          onClick={() =>
            navigate(`/honors/teamoftournament/${team.id}`)
          }
          className="
            mt-8
            w-full
            rounded-2xl
            bg-slate-900
            py-4
            text-white
            font-bold
            hover:bg-amber-500
            transition
          "
        >
          View Formation
        </button>



      </div>



    </article>

  );
};





const Info = ({
  icon,
  label,
  value,
}) => (

  <div className="flex justify-between">


    <span className="flex items-center gap-2 text-slate-500">

      {icon}

      {label}

    </span>



    <span className="font-bold">

      {value}

    </span>


  </div>

);