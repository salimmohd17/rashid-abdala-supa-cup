import { useNavigate, useParams } from "react-router-dom";
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaTrophy, FaFutbol } from "react-icons/fa";

import { champions as staticChampions } from "../../../data/honor";
import { useTournament } from "../../../context/TournamentContext";

import { ProfileHero } from "../profileParts/ProfileHero";
import { BackButton } from "../profileParts/BackButton";
import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";

import { FinalScoreCard } from "../../final/sections/FinalScoreCard";

export const ChampionProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { championsList } = useTournament();

  const activeChampions = championsList || staticChampions;

  const team = activeChampions.find(
    (item) => String(item.id) === String(id)
  );

  if (!team) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Champion Not Found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <ProfileHero
        image={team.coverImage || "/images/heroes/champions.jpg"}
        badge={`${team.year} Champions`}
        title={team.team}
        subtitle={team.slogan}
        color="amber"
      />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <BackButton />

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Club Profile */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <img
              src={team.logo || "/images/logo/placeholder-logo.jpg"}
              alt={team.team}
              className="w-40 h-40 mx-auto rounded-full object-contain"
            />

            <h2 className="mt-6 text-center text-3xl font-black">
              {team.team}
            </h2>

            <p className="mt-3 text-center italic text-amber-500">
              "{team.nickname || "The Champions"}"
            </p>

            <p className="mt-6 text-center leading-8 text-slate-600">
              {team.description || `Champions of the ${team.edition} Rashid Abdalla Supacup.`}
            </p>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Club Information */}
            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <h2 className="mb-8 text-3xl font-black">
                Club Information
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                <ProfileInfoCard
                  icon={<FaCalendarAlt />}
                  title="Founded"
                  value={team.founded || "2026"}
                />

                <ProfileInfoCard
                  icon={<FaMapMarkerAlt />}
                  title="Stadium"
                  value={team.stadium || team.final?.venue || "Ukunda Stadium"}
                />

                <ProfileInfoCard
                  icon={<FaUsers />}
                  title="Coach"
                  value={team.coach || "Head Coach"}
                />

                <ProfileInfoCard
                  icon={<FaTrophy />}
                  title="Captain"
                  value={team.captain || team.final?.playerOfTheMatch || "Team Captain"}
                />
              </div>
            </div>

            {/* Final Summary */}
            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <div className="mb-8">
                <span className="font-bold uppercase tracking-[5px] text-amber-500">
                  Championship Match
                </span>

                <h2 className="mt-3 text-3xl font-black text-slate-800">
                  Final Summary
                </h2>
              </div>

              <FinalScoreCard team={team} />

              <div className="mt-12 text-center">
                <button
                  onClick={() =>
                    navigate(`/honors/champions/${team.id}/final`)
                  }
                  className="inline-flex items-center gap-3 rounded-2xl bg-amber-500 px-8 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900"
                >
                  View Full Match Details
                  <FaFutbol />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};