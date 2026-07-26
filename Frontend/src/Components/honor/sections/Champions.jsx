import { AnimatedCard, AnimatedSection } from "../../Shared";

import { champions } from "../../../data/honor";

import { ChampionCard } from "../cards/ChampionCard";
import { SectionHeader } from "../SectionHeader";

export const Champions = () => {
  return (
    <section
      id="champions-section"
      className="py-24"
    >

      <AnimatedSection>

        <SectionHeader
          badge="Champions"
          title="Rashid Abdalla Super Cup Winners"
          description="
            Every club that has lifted the Rashid Abdalla Super Cup and
            created history in the tournament.
          "
        />

      </AnimatedSection>

      <div
        className="
          mt-16
          grid
          gap-8
          md:grid-cols-2
          xl:grid-cols-3
        "
      >

        {champions.map((team, index) => (

          <AnimatedCard
            key={team.id}
            delay={index * 0.08}
          >

            <ChampionCard team={team} />

          </AnimatedCard>

        ))}

      </div>

    </section>
  );
};