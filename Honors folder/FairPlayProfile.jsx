import { useParams } from "react-router-dom";
import { fairPlay } from "../Data/fairPlay";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaHandshake,
  FaShieldAlt,
  FaTrophy,
  FaArrowLeft,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function FairPlayProfile() {
  const { id } = useParams();

  const team = fairPlay.find(
    (club) => club.id === Number(id)
  );

  if (!team) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Fair Play Team Not Found
      </div>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen">

      {/* Hero */}

      <section className="relative h-[420px]">

        <img
          src={team.coverImage || team.image}
          alt={team.team || team.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative max-w-7xl mx-auto h-full flex items-end px-6 pb-14">

          <div>

            <span className="bg-green-600 px-5 py-2 rounded-full text-white font-bold uppercase text-sm">
              {team.year} Fair Play Winner
            </span>

            <h1 className="text-6xl font-black text-white mt-6">
              {team.team || team.name}
            </h1>

            <p className="text-green-300 text-xl mt-3">
              {team.nickname || team.subtitle}
            </p>

          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          to="/honors"
          className="inline-flex items-center gap-2 mb-10 text-green-600 hover:text-green-700 font-bold"
        >
          <FaArrowLeft />
          Back to Honors
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Left */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <img
              src={team.logo || team.image}
              alt={team.team || team.name}
              className="w-40 h-40 rounded-full object-contain mx-auto"
            />

            <h2 className="text-3xl font-black text-center mt-6">
              {team.team || team.name}
            </h2>

            <p className="text-center text-green-600 italic mt-2">
              "{team.slogan || "Fair Play Champions"}"
            </p>

            <p className="text-slate-600 text-center mt-6 leading-8">
              {team.description ||
                "Awarded for outstanding discipline, respect, and sportsmanship throughout the tournament."}
            </p>

          </div>

          {/* Right */}

          <div className="lg:col-span-2 space-y-8">

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h2 className="text-3xl font-black mb-8">
                Club Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <Info
                  icon={<FaCalendarAlt />}
                  title="Founded"
                  value={team.founded || "-"}
                />

                <Info
                  icon={<FaMapMarkerAlt />}
                  title="Home Stadium"
                  value={team.stadium || "-"}
                />

                <Info
                  icon={<FaUsers />}
                  title="Coach"
                  value={team.coach || "-"}
                />

                <Info
                  icon={<FaTrophy />}
                  title="Captain"
                  value={team.captain || "-"}
                />

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h2 className="text-3xl font-black mb-8">
                Fair Play Statistics
              </h2>

              <div className="grid md:grid-cols-4 gap-6">

                <Stat
                  icon={<FaHandshake />}
                  title="Yellow Cards"
                  value={team.yellowCards}
                  color="text-yellow-500"
                />

                <Stat
                  icon={<FaShieldAlt />}
                  title="Red Cards"
                  value={team.redCards}
                  color="text-red-500"
                />

                <Stat
                  icon={<FaUsers />}
                  title="Fouls"
                  value={team.fouls}
                  color="text-blue-500"
                />

                <Stat
                  icon={<FaTrophy />}
                  title="Award"
                  value={team.award}
                  color="text-green-600"
                />

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

function Info({ icon, title, value }) {
  return (
    <div className="flex items-center gap-4 border rounded-2xl p-5">
      <div className="text-3xl text-green-600">
        {icon}
      </div>

      <div>
        <p className="text-slate-500 text-sm">
          {title}
        </p>

        <h3 className="font-bold text-lg">
          {value}
        </h3>
      </div>
    </div>
  );
}

function Stat({ icon, title, value, color }) {
  return (
    <div className="bg-slate-50 rounded-2xl p-6 text-center">

      <div className={`text-3xl mb-3 ${color}`}>
        {icon}
      </div>

      <h3 className="text-3xl font-black">
        {value}
      </h3>

      <p className="text-slate-500 mt-2">
        {title}
      </p>

    </div>
  );
}