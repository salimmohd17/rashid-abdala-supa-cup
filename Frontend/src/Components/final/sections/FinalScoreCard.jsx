import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import {
  ScoreBadge,
  ScoreInfoCard,
  ScoreTeamCard,
} from "../cards";

import {
  getScoreCard,
  getScoreInfo,
} from "../../../data/champions";

export const FinalScoreCard = ({ team }) => {

  const score = getScoreCard(team);
  const info = getScoreInfo(team);

  return (

    <AnimatedSection>

      <section
        className="
          overflow-hidden
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-5
          shadow-2xl
          sm:p-10
        "
      >

        {/* Teams */}

        <div
          className="
            grid
            items-center
            gap-8
            lg:grid-cols-3
          "
        >

          <AnimatedCard delay={0.05}>

            <ScoreTeamCard
              {...score.home}
            />

          </AnimatedCard>

          <AnimatedCard delay={0.15}>

            <ScoreBadge
              score={score.score}
            />

          </AnimatedCard>

          <AnimatedCard delay={0.25}>

            <ScoreTeamCard
              {...score.away}
            />

          </AnimatedCard>

        </div>

        {/* Divider */}

        <div
          className="
            my-12
            h-px
            bg-gradient-to-r
            from-transparent
            via-slate-300
            to-transparent
          "
        />

        {/* Match Information */}

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            lg:grid-cols-4
          "
        >

          {info.map((item, index) => (

            <AnimatedCard
              key={item.title}
              delay={0.35 + index * 0.08}
            >

              <ScoreInfoCard
                {...item}
              />

            </AnimatedCard>

          ))}

        </div>

      </section>

    </AnimatedSection>

  );

};