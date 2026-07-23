// Champions.jsx

import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaTrophy,
  FaFutbol,
  FaShieldAlt,
} from "react-icons/fa";
import { champions } from "../Data/champions";

function TeamCard({ team }) {
  const navigate = useNavigate();
if(!team){return null;}
  const wins =
    team.stats?.find((stat) => stat.label === "Wins")?.value ?? "-";

  const goals =
    team.stats?.find((stat) => stat.label === "Goals")?.value ?? "-";

  const cleanSheets =
    team.stats?.find((stat) => stat.label === "Clean Sheets")?.value ?? "-";

  const matches =
    team.stats?.find((stat) => stat.label === "Matches")?.value ?? "-";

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
      <div className="relative h-60">
        <img
          src={team.coverImage}
          alt={team.team}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="absolute top-5 left-5">
          <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-xs font-bold uppercase">
            {team.year} Champions
          </span>
        </div>

        <div className="absolute bottom-5 left-5">
          <h2 className="text-3xl font-black text-white">
            {team.team}
          </h2>

          <p className="text-slate-200">
            {team.nickname}
          </p>
        </div>
      </div>

      <div className="flex justify-center -mt-14 relative z-20">
        <div className="bg-white rounded-full p-2 shadow-xl">
          <img
            src={team.logo}
            alt={team.team}
            className="w-28 h-28 rounded-full object-contain"
          />
        </div>
      </div>

      <div className="px-7 pb-8 pt-5">

        <h3 className="text-center text-2xl font-black text-slate-800">
          {team.title}
        </h3>

        <p className="text-center text-amber-500 italic mt-2">
          "{team.slogan}"
        </p>

        <p className="text-center text-slate-600 mt-6 leading-7">
          {team.description}
        </p>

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

          <div className="flex justify-between">
            <span className="flex items-center gap-2 text-slate-500">
              <FaTrophy />
              Captain
            </span>

            <span className="font-bold">
              {team.captain}
            </span>
          </div>

        </div>

        <div className="mt-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-5 text-white">

          <h4 className="font-bold mb-4">
            Championship Final
          </h4>

          <div className="flex justify-between">
            <div>
              <p className="text-white/70 text-sm">Opponent</p>
              <p className="font-bold">{team.final.opponent}</p>
            </div>

            <div className="text-right">
              <p className="text-white/70 text-sm">Score</p>
              <p className="text-2xl font-black">
                {team.final.score}
              </p>
            </div>
          </div>

          <div className="flex justify-between border-t border-white/30 mt-4 pt-4 text-sm">
            <span>{team.final.date}</span>
            <span>{team.final.venue}</span>
          </div>

        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaTrophy className="mx-auto text-amber-500 text-2xl mb-2" />
            <h3 className="text-3xl font-black">{wins}</h3>
            <p className="text-slate-500 text-sm">Wins</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaFutbol className="mx-auto text-green-600 text-2xl mb-2" />
            <h3 className="text-3xl font-black">{goals}</h3>
            <p className="text-slate-500 text-sm">Goals</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaShieldAlt className="mx-auto text-blue-600 text-2xl mb-2" />
            <h3 className="text-3xl font-black">{cleanSheets}</h3>
            <p className="text-slate-500 text-sm">Clean Sheets</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <FaUsers className="mx-auto text-purple-600 text-2xl mb-2" />
            <h3 className="text-3xl font-black">{matches}</h3>
            <p className="text-slate-500 text-sm">Matches</p>
          </div>

        </div>

        <div className="mt-8">
          <h4 className="font-bold text-slate-800 mb-3">
            Tournament Awards
          </h4>

          <div className="flex flex-wrap gap-2">
            {team.awards.map((award) => (
              <span
                key={award}
                className="px-3 py-2 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold"
              >
                {award}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate(`/honors/champions/${team.id}`)}
          className="mt-8 w-full py-4 rounded-2xl bg-slate-900 hover:bg-amber-500 text-white font-bold transition"
        >
          View Champions
        </button>

      </div>
    </div>
  );
}

export default function Champions() {
  return (
    <section className="py-20">

      <div className="text-center mb-14">
        <span className="uppercase tracking-widest font-bold text-amber-500">
          Champions
        </span>

        <h2 className="text-4xl font-black text-slate-800 mt-3">
          Rashid Abdalla Super Cup Winners
        </h2>

        <p className="text-slate-500 mt-4 max-w-3xl mx-auto">
          Every club that has lifted the Rashid Abdalla Super Cup.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {champions.map((team) => (
          <TeamCard
            key={team.id}
            team={team}
          />
        ))}
      </div>

    </section>
  );
}