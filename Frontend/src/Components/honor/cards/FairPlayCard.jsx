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
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-green-200
        hover:shadow-2xl
      "
    >
      {/* Year */}

      <div className="bg-green-600 py-3 text-center font-bold text-white">
        {team.year} Fair Play
      </div>

      {/* Logo */}

      <div className="mt-8 flex justify-center">

        <div
          className="
            overflow-hidden
            rounded-full
            border-4
            border-green-100
            p-1
          "
        >

          <img
            src={team.logo}
            alt={team.team}
            className="
              h-28
              w-28
              rounded-full
              object-contain
              transition-transform
              duration-500
              group-hover:scale-110
              group-hover:rotate-3
            "
          />

        </div>

      </div>

      {/* Header */}

      <div className="px-6 pt-6 text-center">

        <p
          className="
            text-sm
            font-bold
            uppercase
            tracking-[0.2em]
            text-green-600
          "
        >
          {team.award}
        </p>

        <h2 className="mt-2 text-2xl font-black text-slate-800">
          {team.team}
        </h2>

        <p className="mt-2 text-slate-500">
          Fair Play Winners
        </p>

      </div>

      {/* Information */}

      <div className="flex-1 space-y-2 px-6 py-6">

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
          highlight={team.redCards === 0}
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
            transition-all
            duration-300
            hover:bg-green-700
            hover:gap-3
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
  highlight = false,
}) => (
  <div
    className="
      flex
      items-center
      justify-between
      border-b
      border-slate-100
      py-2
      last:border-none
    "
  >

    <span className="flex items-center gap-2 text-slate-500">

      {icon}

      {label}

    </span>

    <span
      className={
        highlight
          ? "font-bold text-green-600"
          : "font-bold text-slate-800"
      }
    >
      {value}
    </span>

  </div>
);