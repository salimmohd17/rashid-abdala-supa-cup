import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";

export const ChampionCard = ({ team }) => {
  const navigate = useNavigate();

  if (!team) return null;

  const getStat = (label) =>
    team.stats?.find((stat) => stat.label === label)?.value ?? "-";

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
        duration-500
        hover:-translate-y-3
        hover:border-amber-200
        hover:shadow-2xl
      "
    >

      {/* Champion Banner */}

      <div
        className="
          flex
          items-center
          justify-center
          gap-2
          bg-gradient-to-r
          from-amber-500
          to-yellow-500
          py-4
          font-bold
          tracking-wide
          text-white
        "
      >
        <FaTrophy />

        {team.year} Champions
      </div>

      {/* Logo */}

      <div className="mt-8 flex justify-center">

        <div
          className="
            rounded-full
            border-4
            border-amber-100
            bg-white
            p-2
            shadow-lg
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
            "
          />

        </div>

      </div>

      {/* Name */}

      <div className="px-6 pt-6 text-center">

        <h2 className="text-2xl font-black text-slate-900">
          {team.team}
        </h2>

        <p className="mt-2 italic text-amber-500">
          "{team.slogan}"
        </p>

      </div>

      {/* Information */}

      <div className="flex-1 px-6 py-8 space-y-4">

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

        {/* Stats */}

        <div className="grid grid-cols-2 gap-4 pt-3">

          <StatCard
            title="Wins"
            value={getStat("Wins")}
          />

          <StatCard
            title="Goals"
            value={getStat("Goals")}
          />

        </div>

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
            gap-3
            rounded-xl
            bg-amber-500
            py-3.5
            font-semibold
            text-white
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:bg-amber-600
          "
        >
          View Champion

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
  <div className="flex items-center justify-between">

    <span className="flex items-center gap-2 text-slate-500">

      {icon}

      {label}

    </span>

    <span className="font-bold text-slate-900">
      {value}
    </span>

  </div>
);

const StatCard = ({
  title,
  value,
}) => (
  <div
    className="
      rounded-xl
      bg-slate-50
      p-4
      text-center
      transition
      duration-300
      hover:bg-amber-50
    "
  >

    <p className="text-xs uppercase tracking-wider text-slate-500">
      {title}
    </p>

    <p className="mt-2 text-2xl font-black text-slate-900">
      {value}
    </p>

  </div>
);