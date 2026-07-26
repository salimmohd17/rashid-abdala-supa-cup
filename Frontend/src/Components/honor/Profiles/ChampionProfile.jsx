import { useNavigate, useParams } from "react-router-dom";

import { champions } from "../../../data/honor";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy,
  FaFutbol,
} from "react-icons/fa";

import { ProfileHero } from "../profileParts/ProfileHero";
import { BackButton } from "../profileParts/BackButton";
import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";
import { ProfileStatCard } from "../profileParts/ProfileStatCard";

export const ChampionProfile = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const team = champions.find(
    (item) => item.id === Number(id)
  );

  if (!team) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-black">
          Champion Not Found
        </h1>
      </main>
    );
  }
  console.log(team.final);

  return (
    <main className="bg-slate-50 min-h-screen">

      <ProfileHero
        image={team.coverImage}
        badge={`${team.year} Champions`}
        title={team.team}
        subtitle={team.nickname}
      />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <BackButton />

        <div className="grid lg:grid-cols-3 gap-10 mt-10">

          {/* Club Card */}

          <aside
            className="
              bg-white
              rounded-3xl
              shadow-xl
              border
              border-slate-200
              overflow-hidden
            "
          >

            <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-28" />

            <div className="-mt-16 px-8 pb-8">

              <div className="flex justify-center">

                <div className="bg-white rounded-full p-3 shadow-xl">

                  <img
                    src={team.logo}
                    alt={team.team}
                    className="
                      w-32
                      h-32
                      rounded-full
                      object-contain
                    "
                  />

                </div>

              </div>

              <h2 className="mt-6 text-center text-3xl font-black text-slate-800">
                {team.team}
              </h2>

              <p className="mt-2 text-center italic text-amber-500">
                "{team.slogan}"
              </p>

              <p className="mt-6 text-center leading-8 text-slate-600">
                {team.description}
              </p>

              <div className="mt-8">

                <h3 className="font-black text-slate-800 mb-4">
                  Tournament Awards
                </h3>

                <div className="flex flex-wrap gap-3">

                  {team.awards?.map((award) => (

                    <span
                      key={award}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-amber-100
                        text-amber-700
                        text-sm
                        font-semibold
                      "
                    >
                      {award}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          </aside>

          {/* Right Content */}

          <div className="lg:col-span-2 space-y-10">

            {/* Championship Information */}

            <section
              className="
                bg-white
                rounded-3xl
                shadow-xl
                border
                border-slate-200
                p-8
              "
            >

              <h2 className="text-3xl font-black text-slate-800 mb-8">
                Championship Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <ProfileInfoCard
                  icon={<FaCalendarAlt />}
                  title="Founded"
                  value={team.founded}
                />

                <ProfileInfoCard
                  icon={<FaMapMarkerAlt />}
                  title="Stadium"
                  value={team.stadium}
                />

                <ProfileInfoCard
                  icon={<FaUsers />}
                  title="Coach"
                  value={team.coach}
                />

                <ProfileInfoCard
                  icon={<FaTrophy />}
                  title="Captain"
                  value={team.captain}
                />

              </div>

            </section>

            {/* Tournament Statistics */}

            <section
              className="
                bg-white
                rounded-3xl
                shadow-xl
                border
                border-slate-200
                p-8
              "
            >

              <h2 className="text-3xl font-black text-slate-800 mb-8">
                Tournament Statistics
              </h2>

              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">

                {team.stats?.map((stat) => (

                  <ProfileStatCard
                    key={stat.label}
                    value={stat.value}
                    label={stat.label}
                  />

                ))}

              </div>

            </section>
                        {/* Championship Final */}

            <section
              className="
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-amber-500
                via-orange-500
                to-amber-600
                shadow-xl
              "
            >

              <div className="p-8 md:p-10">

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

                  <div>

                    <span
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        bg-white/20
                        px-4
                        py-2
                        text-sm
                        font-bold
                        uppercase
                        tracking-wider
                        text-white
                      "
                    >
                      <FaFutbol />

                      Grand Final

                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white">
                      {team.final.score}
                    </h2>

                    <p className="mt-3 text-xl text-white/90">
                      {team.team} vs {team.final.opponent}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-6 text-white/90">

                      <div>

                        <p className="text-sm uppercase tracking-wider text-white/70">
                          Date
                        </p>

                        <p className="font-bold">
                          {team.final.date}
                        </p>

                      </div>

                      <div>

                        <p className="text-sm uppercase tracking-wider text-white/70">
                          Venue
                        </p>

                        <p className="font-bold">
                          {team.final.venue}
                        </p>

                      </div>

                      <div>

                        <p className="text-sm uppercase tracking-wider text-white/70">
                          Man of the Match
                        </p>

                        <p className="font-bold">
                          {team.final.playerOfTheMatch}
                        </p>

                      </div>

                    </div>

                  </div>

                  <div className="flex flex-col gap-4">

                    <button
                      onClick={() =>
                        navigate(`/honors/champions/${team.id}/final`)
                      }
                      className="
                        rounded-2xl
                        bg-white
                        px-8
                        py-4
                        font-bold
                        text-amber-600
                        shadow-lg
                        transition-all
                        hover:-translate-y-1
                        hover:bg-slate-900
                        hover:text-white
                      "
                    >
                      View Final
                    </button>

                    <div
                      className="
                        rounded-2xl
                        border
                        border-white/20
                        bg-white/10
                        px-6
                        py-4
                        backdrop-blur
                      "
                    >

                      <p className="text-sm text-white/70">
                        Champions
                      </p>

                      <h3 className="mt-1 text-3xl font-black text-white">
                        {team.year}
                      </h3>

                    </div>

                  </div>

                </div>

              </div>

            </section>

          </div>

        </div>

      </section>

    </main>

  );

};