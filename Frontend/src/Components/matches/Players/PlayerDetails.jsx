import { useParams } from "react-router-dom";

import { players } from "../../../data";

import {
  PlayerHero,
  PlayerStats,
  PlayerInformation,
  PlayerBiography,
  PlayerAchievements,
  TeamSummary,
} from ".";

export const PlayerDetails = () => {

  const { id } = useParams();

  const player = players.find(
    (player) => player.id === Number(id)
  );

  if (!player) {

    return (

      <section className="min-h-screen bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="
            rounded-3xl
            bg-white
            p-16
            text-center
            shadow-sm
          ">

            <h1 className="text-4xl font-black text-slate-900">

              Player Not Found

            </h1>

            <p className="mt-4 text-slate-500">

              The player you are looking for does not exist.

            </p>

          </div>

        </div>

      </section>

    );

  }

  return (

    <main className="min-h-screen bg-slate-50 py-12 md:py-16">

      <div className="mx-auto max-w-7xl px-6">

        <PlayerHero
          player={player}
        />

        <PlayerStats
          statistics={player.statistics}
        />

        <PlayerInformation
          player={player}
        />

        <PlayerBiography
          biography={player.biography}
        />

        <PlayerAchievements
          achievements={player.achievements}
        />

        <TeamSummary
          team={player.team}
        />

      </div>

    </main>

  );

};