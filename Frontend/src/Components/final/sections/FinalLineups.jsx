import {
  AnimatedCard,
  SectionHeader,
} from "../../Shared";

import { PlayerCard } from "../cards";

import { getLineups } from "../../../data/champions/lineups";

export const FinalLineups = ({ team }) => {

  if (!team?.lineups) return null;

  const { home, away } = getLineups(team);

  return (

    <section className="py-10">

      <SectionHeader
        badge="Starting Lineups"
        title="The Players"
        description="
          Meet the starting elevens that competed in the
          Rashid Abdalla Super Cup Final.
        "
      />

      <div
        className="
          grid
          gap-10
          lg:grid-cols-2
        "
      >

        {/* Home Team */}

        <div
          className="
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-lg
          "
        >

          <h3
            className="
              mb-8
              text-center
              text-3xl
              font-black
              text-amber-500
            "
          >
            {team.team}
          </h3>

          <div className="space-y-4">

            {home.map((player, index) => (

              <AnimatedCard
                key={player.number}
                delay={index * 0.05}
              >

                <PlayerCard
                  {...player}
                />

              </AnimatedCard>

            ))}

          </div>

        </div>

        {/* Away Team */}

        <div
          className="
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-lg
          "
        >

          <h3
            className="
              mb-8
              text-center
              text-3xl
              font-black
              text-slate-800
            "
          >
            {team.final.opponent}
          </h3>

          <div className="space-y-4">

            {away.map((player, index) => (

              <AnimatedCard
                key={player.number}
                delay={index * 0.05}
              >

                <PlayerCard
                  {...player}
                />

              </AnimatedCard>

            ))}

          </div>

        </div>

      </div>

    </section>

  );

};