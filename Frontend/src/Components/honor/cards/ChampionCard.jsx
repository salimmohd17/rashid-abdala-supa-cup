import { useNavigate } from "react-router-dom";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy,
  FaFutbol,
  FaShieldAlt,
} from "react-icons/fa";


export const ChampionCard = ({ team }) => {

  const navigate = useNavigate();


  if (!team) return null;


  const getStat = (label) =>
    team.stats?.find(
      (stat) => stat.label === label
    )?.value ?? "-";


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
          src={team.coverImage}
          alt={team.team}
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
          {team.year} Champions
        </span>


        <div className="absolute bottom-5 left-5">

          <h2 className="text-3xl font-black text-white">
            {team.team}
          </h2>


          <p className="text-slate-200">
            {team.nickname}
          </p>

        </div>


      </div>


      {/* Logo */}

      <div className="flex justify-center -mt-14 relative z-10">

        <div className="bg-white rounded-full p-2 shadow-xl">

          <img
            src={team.logo}
            alt={team.team}
            className="w-28 h-28 rounded-full object-contain"
          />

        </div>

      </div>



      <div className="px-7 pt-5 pb-8">


        <h3 className="text-center text-2xl font-black text-slate-800">
          {team.title}
        </h3>


        <p className="text-center mt-2 italic text-amber-500">
          "{team.slogan}"
        </p>


        <p className="mt-6 text-center leading-7 text-slate-600">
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


          <Info
            icon={<FaTrophy />}
            label="Captain"
            value={team.captain}
          />


        </div>



        <div className="grid grid-cols-2 gap-4 mt-8">


          <Stat
            icon={<FaTrophy />}
            value={getStat("Wins")}
            label="Wins"
          />


          <Stat
            icon={<FaFutbol />}
            value={getStat("Goals")}
            label="Goals"
          />


          <Stat
            icon={<FaShieldAlt />}
            value={getStat("Clean Sheets")}
            label="Clean Sheets"
          />


          <Stat
            icon={<FaUsers />}
            value={getStat("Matches")}
            label="Matches"
          />


        </div>



        <button
          onClick={() =>
            navigate(`/honors/champions/${team.id}`)
          }
          className="
            mt-8
            w-full
            py-4
            rounded-2xl
            bg-slate-900
            hover:bg-amber-500
            text-white
            font-bold
            transition
          "
        >
          View Champions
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

    <div className="mb-2 text-2xl text-amber-500">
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