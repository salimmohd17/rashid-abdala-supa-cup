import { champions } from "../../../data/honor";

import { ChampionCard } from "../cards/ChampionCard";

import { SectionHeader } from "../SectionHeader";


export const Champions = () => {
  return (
    <section className="py-20">


      <SectionHeader

        badge="Champions"

        title="Rashid Abdalla Super Cup Winners"

        description="
          Every club that has lifted the Rashid Abdalla Super Cup and
          created history in the tournament.
        "

      />


      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
        "
      >

        {champions.map((team) => (

          <ChampionCard

            key={team.id}

            team={team}

          />

        ))}

      </div>


    </section>
  );
};