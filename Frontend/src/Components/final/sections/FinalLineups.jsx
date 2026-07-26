import { PlayerCard } from "../cards";
import { getLineups } from "../../../data/champions/lineups";

export const FinalLineups = ({ team }) => {
  if (!team?.lineups) return null;

  const { home, away } = getLineups(team);

  return (
    <section className="space-y-10">

      <div className="text-center">

        <span className="font-bold uppercase tracking-[5px] text-amber-500">
          Starting Lineups
        </span>

        <h2 className="mt-3 text-4xl font-black text-slate-800">
          The Players
        </h2>

        <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
          Meet the starting elevens that competed in the Rashid Abdalla
          Super Cup Final.
        </p>

      </div>

      <div className="grid gap-10 lg:grid-cols-2">

        <div>

          <h3 className="mb-6 text-2xl font-black text-slate-800">
            {team.team}
          </h3>

          <div className="space-y-4">

            {home.map((player) => (

              <PlayerCard
                key={player.number}
                {...player}
              />

            ))}

          </div>

        </div>

        <div>

          <h3 className="mb-6 text-2xl font-black text-slate-800">
            {team.final.opponent}
          </h3>

          <div className="space-y-4">

            {away.map((player) => (

              <PlayerCard
                key={player.number}
                {...player}
              />

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};