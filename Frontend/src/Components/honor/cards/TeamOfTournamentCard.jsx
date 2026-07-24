import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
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
        flex
        flex-col
        h-full
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >

      {/* Year */}

      <div className="bg-amber-500 py-3 text-center font-bold text-white">
        {team.year} Best XI
      </div>

      {/* Image */}

      <div className="mt-8 flex justify-center">

        <img
          src={team.logo || team.image}
          alt={team.name}
          className="
            h-28
            w-28
            rounded-full
            border-4
            border-amber-100
            bg-white
            object-cover
          "
        />

      </div>

      {/* Header */}

      <div className="px-6 pt-6 text-center">

        <p className="text-sm font-bold uppercase tracking-widest text-amber-500">
          Team of the Tournament
        </p>

        <h2 className="mt-2 text-2xl font-black text-slate-800">
          {team.name}
        </h2>

        <p className="mt-2 text-slate-500">
          {team.subtitle}
        </p>

      </div>

      {/* Quick Information */}

      <div className="flex-1 space-y-3 px-6 py-6">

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

      {/* Button */}

      <div className="px-6 pb-6">

        <button
          onClick={() =>
            navigate(`/honors/teamoftournament/${team.id}`)
          }
          className="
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
          More Details

          <FaArrowRight className="text-sm" />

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

  <div className="flex items-center justify-between">

    <span className="flex items-center gap-2 text-slate-500">
      {icon}
      {label}
    </span>

    <span className="font-bold text-slate-800">
      {value}
    </span>

  </div>

);