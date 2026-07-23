import { useNavigate } from "react-router-dom";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaHandshake,
  FaShieldAlt,
  FaTrophy,
} from "react-icons/fa";


export const FairPlayCard = ({ team }) => {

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
          alt={team.team || team.name}
          className="w-full h-full object-cover"
        />


        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />


        <span
          className="
            absolute
            top-5
            left-5
            bg-green-600
            text-white
            px-4
            py-2
            rounded-full
            text-xs
            font-bold
            uppercase
          "
        >
          {team.year} Fair Play
        </span>



        <div className="absolute bottom-5 left-5">

          <h2 className="text-3xl font-black text-white">
            {team.team || team.name}
          </h2>


          <p className="text-slate-200">
            {team.nickname || team.subtitle}
          </p>

        </div>


      </div>




      {/* Logo */}

      <div className="flex justify-center -mt-14 relative z-10">

        <div className="rounded-full bg-white p-2 shadow-xl">

          <img
            src={team.logo}
            alt={team.team}
            className="w-28 h-28 rounded-full object-contain"
          />

        </div>

      </div>




      <div className="px-7 pt-6 pb-8">


        <h3 className="text-center text-2xl font-black text-slate-800">
          Fair Play Champions
        </h3>


        <p className="mt-2 text-center italic text-green-600">
          "{team.slogan}"
        </p>



        <p className="mt-5 text-center leading-7 text-slate-600">
          {team.description}
        </p>



        <div className="mt-8 space-y-4">


          <Info
            icon={<FaCalendarAlt />}
            label="Founded"
            value={team.founded}
          />


          <Info
            icon={<FaMapMarkerAlt />}
            label="Stadium"
            value={team.stadium}
          />


          <Info
            icon={<FaUsers />}
            label="Coach"
            value={team.coach}
          />


        </div>




        <div className="grid grid-cols-2 gap-4 mt-8">


          <Stat
            icon={<FaHandshake />}
            value={team.yellowCards}
            label="Yellow Cards"
          />


          <Stat
            icon={<FaShieldAlt />}
            value={team.redCards}
            label="Red Cards"
          />


        </div>





        <div
          className="
            mt-8
            rounded-2xl
            bg-gradient-to-r
            from-green-600
            to-emerald-500
            p-6
            text-white
          "
        >

          <div className="flex items-center gap-3">

            <FaTrophy className="text-3xl" />


            <div>

              <p className="text-sm text-white/70">
                Award
              </p>


              <h4 className="text-xl font-black">
                {team.award}
              </h4>

            </div>


          </div>


        </div>





        <button
          onClick={() =>
            navigate(`/honors/fairplay/${team.id}`)
          }
          className="
            mt-8
            w-full
            rounded-2xl
            bg-slate-900
            py-4
            text-white
            font-bold
            hover:bg-green-600
            transition
          "
        >
          View Team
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





const Stat = ({
  icon,
  value,
  label,
}) => (

  <div className="rounded-2xl bg-slate-50 p-4 text-center">

    <div className="mb-2 text-2xl text-green-600">
      {icon}
    </div>


    <h3 className="text-3xl font-black">
      {value}
    </h3>


    <p className="text-sm text-slate-500">
      {label}
    </p>


  </div>

);