import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaUsers,
  FaHandshake,
  FaShieldAlt,
} from "react-icons/fa";

export const FairPlayCard = ({ team }) => {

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

      <div className="bg-green-600 py-3 text-center font-bold text-white">
        {team.year} Fair Play
      </div>


      {/* Logo */}

      <div className="mt-8 flex justify-center">

        <img
          src={team.logo}
          alt={team.team}
          className="
            h-28
            w-28
            rounded-full
            border-4
            border-green-100
            bg-white
            object-contain
          "
        />

      </div>


      {/* Header */}

      <div className="px-6 pt-6 text-center">

        <p className="text-sm font-bold uppercase tracking-widest text-green-600">
          {team.award}
        </p>

        <h2 className="mt-2 text-2xl font-black text-slate-800">
          {team.team}
        </h2>

        <p className="mt-2 text-slate-500">
          Fair Play Winners
        </p>

      </div>


      {/* Quick Information */}

      <div className="flex-1 space-y-3 px-6 py-6">

        <Info
          icon={<FaUsers />}
          label="Coach"
          value={team.coach}
        />

        <Info
          icon={<FaHandshake />}
          label="Yellow Cards"
          value={team.yellowCards}
        />

        <Info
          icon={<FaShieldAlt />}
          label="Red Cards"
          value={team.redCards}
        />

        <Info
          label="Matches"
          value={team.matches}
        />

      </div>


      {/* Button */}

      <div className="px-6 pb-6">

        <button
          onClick={() =>
            navigate(`/honors/fairplay/${team.id}`)
          }
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-green-600
            py-3
            font-semibold
            text-white
            transition
            hover:bg-green-700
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