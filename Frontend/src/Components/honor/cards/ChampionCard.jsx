import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import {
  FaCalendarAlt,
  FaUsers,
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
        {team.year} Champions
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
            border-amber-100
            bg-white
            object-contain
          "
        />

      </div>

      {/* Header */}

      <div className="px-6 pt-6 text-center">

        <h2 className="text-2xl font-black">
          {team.team}
        </h2>

        <p className="mt-2 text-amber-500 italic">
          "{team.slogan}"
        </p>

      </div>

      {/* Quick Info */}

      <div className="flex-1 space-y-3 px-6 py-6">

        <Info
          icon={<FaCalendarAlt />}
          label="Founded"
          value={team.founded}
        />

        <Info
          icon={<FaUsers />}
          label="Coach"
          value={team.coach}
        />

        <Info
          label="Wins"
          value={getStat("Wins")}
        />

        <Info
          label="Goals"
          value={getStat("Goals")}
        />

      </div>

      {/* Button */}

      <div className="px-6 pb-6">

        <button
          onClick={() =>
            navigate(`/honors/champions/${team.id}`)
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

          <FaArrowRight />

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

    <span className="font-bold text-slate-800">
      {value}
    </span>

  </div>

);