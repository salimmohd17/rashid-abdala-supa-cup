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
        group
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-3
        hover:shadow-2xl
      "
    >
      {/* Cover */}

      <div className="relative h-56 overflow-hidden">

        <img
          src={team.coverImage}
          alt={team.name}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-slate-950
            via-slate-900/40
            to-transparent
          "
        />

        <span
          className="
            absolute
            left-5
            top-5
            rounded-full
            bg-amber-500
            px-4
            py-2
            text-sm
            font-bold
            text-white
          "
        >
          {team.year}
        </span>

      </div>

      {/* Logo */}

      <div className="-mt-14 flex justify-center">

        <div
          className="
            rounded-full
            border-4
            border-white
            bg-white
            p-2
            shadow-xl
          "
        >

          <img
            src={team.logo || team.image}
            alt={team.name}
            className="
              h-24
              w-24
              rounded-full
              object-cover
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
            tracking-[0.25em]
            text-amber-500
          "
        >
          Team of the Tournament
        </p>

        <h2
          className="
            mt-3
            text-2xl
            font-black
            text-slate-900
          "
        >
          {team.name}
        </h2>

        <p className="mt-2 text-slate-500">
          {team.subtitle}
        </p>

      </div>

      {/* Information */}

      <div className="space-y-4 px-6 py-8">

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
            gap-3
            rounded-2xl
            bg-amber-500
            py-3.5
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-amber-600
            hover:gap-4
          "
        >
          View Best XI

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
  <div
    className="
      flex
      items-center
      justify-between
      rounded-xl
      bg-slate-50
      px-4
      py-3
    "
  >

    <span
      className="
        flex
        items-center
        gap-3
        text-slate-600
      "
    >
      <span className="text-amber-500">
        {icon}
      </span>

      {label}
    </span>

    <span
      className="
        font-bold
        text-slate-900
      "
    >
      {value}
    </span>

  </div>
);