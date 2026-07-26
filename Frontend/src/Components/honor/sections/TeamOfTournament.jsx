import { teamOfTournament } from "../../../data/honor";

import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { TeamOfTournamentCard } from "../cards/TeamOfTournamentCard";
import { SectionHeader } from "../SectionHeader";

export const TeamOfTournament = () => {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-20">

      <AnimatedSection>

        <SectionHeader
          badge="Team of the Tournament"
          title="Best XI"
          description="
            The eleven outstanding players selected for their exceptional
            performances throughout the Rashid Abdalla Super Cup.
          "
        />

      </AnimatedSection>

      <div
        className="
          mx-auto
          mt-14
          grid
          max-w-7xl
          grid-cols-1
          gap-8
          px-6
          md:grid-cols-2
          xl:grid-cols-3
        "
      >

        {teamOfTournament.map((team, index) => (

          <AnimatedCard
            key={team.id}
            delay={index * 0.15}
          >

            <TeamOfTournamentCard
              team={team}
            />

          </AnimatedCard>

        ))}

      </div>

    </section>
  );
};