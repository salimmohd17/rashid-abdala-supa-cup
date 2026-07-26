import {
  AnimatedCard,
  SectionHeader,
} from "../../Shared";

import { MatchInfoCard } from "../cards/MatchInfoCard";

import { getMatchInfo } from "../../../data/champions/matchInfo";

export const FinalMatchInfo = ({ team }) => {

  if (!team?.final) return null;

  const cards = getMatchInfo(team);

  return (

    <section className="py-10">

      <SectionHeader
        badge="Match Information"
        title="Final Match Details"
        description="
          Every important detail from the championship match
          including the venue, attendance, kickoff time,
          weather and official match information.
        "
      />

      <div
        className="
          grid
          gap-6
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >

        {cards.map((card, index) => (

          <AnimatedCard
            key={card.title}
            delay={index * 0.08}
          >

            <MatchInfoCard
              {...card}
            />

          </AnimatedCard>

        ))}

      </div>

    </section>

  );

};