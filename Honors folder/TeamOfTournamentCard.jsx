import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaFutbol,
  FaShieldAlt,
} from "react-icons/fa";

export default function TeamOfTournamentCard({ team }) {
  const navigate = useNavigate();

  if (!team) return null;

  return (
    <div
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

        <div className="absolute top-5 left-5">
          <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-xs font-bold uppercase">
            {team.year} Best XI
          </span>
        </div>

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

      <div className="flex justify-center -mt-14 relative z-20">
        <div className="bg-white rounded-full p-2 shadow-xl">
          <img
            src={team.logo || team.image}
            alt={team.name}
            className="w-28 h-28 rounded-full object-cover"
          />
        </div>
      </div>

      {/* Body */}

      <div className="px-7 pb-8 pt-5">
        <h3 className="text-center text-2xl font-black text-slate-800">
          Team of the Tournament
        </h3>

        <p className="text-center text-amber-500 italic mt-2">
          "{team.slogan}"
        </p>

        <p className="text-center text-slate-600 mt-6 leading-7">
          {team.description}
        </p>

        {/* Information */}

        <div className="mt-8 space-y-4">
          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaShieldAlt />
              Formation
            </span>

            <span className="font-bold">
              {team.formation}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaUsers />
              Players
            </span>

            <span className="font-bold">
              {team.players}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaFutbol />
              Clubs
            </span>

            <span className="font-bold">
              {team.clubs}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaChalkboardTeacher />
              Coach
            </span>

            <span className="font-bold">
              {team.coach}
            </span>
          </div>
        </div>

        {/* Formation Summary */}

        <div className="mt-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-5 text-white">
          <h4 className="font-bold mb-4">
            Tactical Formation
          </h4>

          <div className="flex justify-between">
            <div>
              <p className="text-white/70 text-sm">
                Formation
              </p>

              <p className="font-bold">
                {team.formation}
              </p>
            </div>

            <div className="text-right">
              <p className="text-white/70 text-sm">
                Players
              </p>

              <p className="text-2xl font-black">
                {team.players}
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}

        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaShieldAlt className="mx-auto text-blue-600 text-2xl mb-2" />

            <h3 className="text-3xl font-black">
              {team.formation}
            </h3>

            <p className="text-slate-500 text-sm">
              Formation
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaUsers className="mx-auto text-purple-600 text-2xl mb-2" />

            <h3 className="text-3xl font-black">
              {team.players}
            </h3>

            <p className="text-slate-500 text-sm">
              Players
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaFutbol className="mx-auto text-green-600 text-2xl mb-2" />

            <h3 className="text-3xl font-black">
              {team.clubs}
            </h3>

            <p className="text-slate-500 text-sm">
              Clubs
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaChalkboardTeacher className="mx-auto text-amber-500 text-2xl mb-2" />

            <h3 className="text-lg font-black">
              {team.coach}
            </h3>

            <p className="text-slate-500 text-sm">
              Coach
            </p>
          </div>
        </div>

        {/* Button */}

        <button
          onClick={() =>
            navigate(`/honors/teamoftournament/${team.id}`)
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
            transition-all
            duration-300
          "
        >
          View Formation
        </button>
      </div>
    </div>
  );
}