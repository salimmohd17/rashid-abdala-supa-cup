import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaHandshake,
  FaShieldAlt,
  FaTrophy,
} from "react-icons/fa";

export default function FairPlayCard({ team }) {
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
          alt={team.team || team.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="absolute top-5 left-5">
          <span className="bg-green-600 text-white px-4 py-2 rounded-full text-xs font-bold uppercase">
            {team.year} Fair Play
          </span>
        </div>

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

      <div className="flex justify-center -mt-14 relative z-20">

        <div className="bg-white rounded-full p-2 shadow-xl">

          <img
            src={team.logo}
            alt={team.team || team.name}
            className="w-28 h-28 rounded-full object-contain"
          />

        </div>

      </div>

      {/* Body */}

      <div className="px-7 pt-6 pb-8">

        <h3 className="text-2xl text-center font-black text-slate-800">
          Fair Play Champions
        </h3>

        <p className="text-center italic text-green-600 mt-2">
          "{team.slogan}"
        </p>

        <p className="text-center text-slate-600 mt-5 leading-7">
          {team.description}
        </p>

        {/* Club Info */}

        <div className="mt-8 space-y-4">

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaCalendarAlt />
              Founded
            </span>

            <span className="font-bold">
              {team.founded}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaMapMarkerAlt />
              Stadium
            </span>

            <span className="font-bold">
              {team.stadium}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaUsers />
              Coach
            </span>

            <span className="font-bold">
              {team.coach}
            </span>
          </div>

        </div>

        {/* Fair Play Stats */}

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="bg-slate-50 rounded-2xl p-4 text-center">

            <FaHandshake className="mx-auto text-green-600 text-2xl mb-2"/>

            <h3 className="text-3xl font-black">
              {team.yellowCards}
            </h3>

            <p className="text-slate-500 text-sm">
              Yellow Cards
            </p>

          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">

            <FaShieldAlt className="mx-auto text-red-500 text-2xl mb-2"/>

            <h3 className="text-3xl font-black">
              {team.redCards}
            </h3>

            <p className="text-slate-500 text-sm">
              Red Cards
            </p>

          </div>

        </div>

        {/* Award */}

        <div className="mt-8 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 text-white p-6">

          <div className="flex items-center gap-3">

            <FaTrophy className="text-3xl"/>

            <div>

              <p className="text-white/70 text-sm">
                Award
              </p>

              <h4 className="font-black text-xl">
                {team.award}
              </h4>

            </div>

          </div>

        </div>

        {/* Button */}

        <button
          onClick={() => navigate(`/honors/fairplay/${team.id}`)}
          className="
            mt-8
            w-full
            py-4
            rounded-2xl
            bg-slate-900
            hover:bg-green-600
            text-white
            font-bold
            transition-all
          "
        >
          View Team
        </button>

      </div>

    </div>
  );
}