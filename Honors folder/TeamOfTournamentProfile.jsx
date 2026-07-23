import { Link, useParams } from "react-router-dom";
import { teamOfTournament } from "../Data/teamOfTournament";

import {
  FaArrowLeft,
  FaUsers,
  FaShieldAlt,
  FaChalkboardTeacher,
  FaFutbol,
} from "react-icons/fa";

export default function TeamOfTournamentProfile() {
  const { id } = useParams();

  const team = teamOfTournament.find(
    (item) => item.id === Number(id)
  );

  if (!team) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Team of the Tournament Not Found
      </div>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen">

      {/* Hero */}

      <section className="relative h-[450px]">

        <img
          src={team.coverImage || team.image}
          alt={team.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto h-full flex items-end px-6 pb-14">

          <div>

            <span className="bg-amber-500 px-5 py-2 rounded-full text-white uppercase font-bold text-sm">
              {team.year} Team of the Tournament
            </span>

            <h1 className="mt-6 text-6xl font-black text-white">
              {team.name}
            </h1>

            <p className="mt-3 text-amber-300 text-xl">
              {team.subtitle}
            </p>

          </div>

        </div>

      </section>

      {/* Content */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          to="/honors"
          className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-600 font-bold mb-10"
        >
          <FaArrowLeft />
          Back to Honors
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Left Card */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <img
              src={team.logo || team.image}
              alt={team.name}
              className="w-40 h-40 rounded-full object-cover mx-auto"
            />

            <h2 className="text-center text-3xl font-black mt-6">
              {team.name}
            </h2>

            <p className="text-center italic text-amber-500 mt-2">
              "{team.slogan}"
            </p>

            <p className="text-center text-slate-600 mt-6 leading-8">
              {team.description}
            </p>

          </div>

          {/* Right */}

          <div className="lg:col-span-2 space-y-8">

            {/* Information */}

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h2 className="text-3xl font-black mb-8">
                Team Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <Info
                  icon={<FaShieldAlt />}
                  title="Formation"
                  value={team.formation}
                />

                <Info
                  icon={<FaUsers />}
                  title="Players"
                  value={team.players}
                />

                <Info
                  icon={<FaFutbol />}
                  title="Clubs"
                  value={team.clubs}
                />

                <Info
                  icon={<FaChalkboardTeacher />}
                  title="Coach"
                  value={team.coach}
                />

              </div>

            </div>

            {/* Statistics */}

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h2 className="text-3xl font-black mb-8">
                Tournament Statistics
              </h2>

              <div className="grid md:grid-cols-4 gap-6">

                {team.stats?.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-slate-50 rounded-2xl p-6 text-center"
                  >
                    <h3 className="text-4xl font-black text-amber-500">
                      {stat.value}
                    </h3>

                    <p className="text-slate-500 mt-3">
                      {stat.label}
                    </p>
                  </div>
                ))}

              </div>

            </div>
            <div className="bg-white rounded-3xl shadow-lg p-8">
  <h2 className="text-3xl font-black mb-8">
    Tactical Formation
  </h2>

  <div className="flex justify-center">
    <div className="bg-amber-500 text-white px-10 py-6 rounded-3xl text-center">
      <p className="text-white/70">
        Formation
      </p>

      <h3 className="text-5xl font-black mt-2">
        {team.formation}
      </h3>
    </div>
  </div>
</div>
<div className="bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-3xl font-black mb-8">
    Starting XI
  </h2>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {team.startingXI?.map((player) => (

      <div
        key={player.number}
        className="border rounded-2xl p-5 text-center"
      >

        <img
          src={player.image}
          alt={player.name}
          className="w-24 h-24 rounded-full object-cover mx-auto"
        />

        <h3 className="font-black text-lg mt-4">
          {player.name}
        </h3>

        <p className="text-slate-500">
          {player.position}
        </p>

        <span className="inline-block mt-3 bg-amber-500 text-white px-3 py-1 rounded-full">
          #{player.number}
        </span>

      </div>

    ))}

  </div>

</div>
<div className="bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-3xl font-black mb-8">
    Bench
  </h2>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {team.bench?.map((player) => (

      <div
        key={player.number}
        className="border rounded-2xl p-5 text-center"
      >

        <img
          src={player.image}
          alt={player.name}
          className="w-20 h-20 rounded-full object-cover mx-auto"
        />

        <h3 className="font-bold mt-3">
          {player.name}
        </h3>

        <p className="text-slate-500">
          {player.position}
        </p>

      </div>

    ))}

  </div>

</div>
<div className="bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-3xl font-black mb-8">
    Gallery
  </h2>

  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

    {team.gallery?.map((image, index) => (

      <img
        key={index}
        src={image}
        alt=""
        className="rounded-2xl h-48 w-full object-cover"
      />

    ))}

  </div>

</div>
            /*tutaongeza vizuri tukiwa sote 

          </div>

        </div>

      </section>

    </main>
  );
}

function Info({ icon, title, value }) {
  return (
    <div className="flex items-center gap-4 border rounded-2xl p-5">

      <div className="text-3xl text-amber-500">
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