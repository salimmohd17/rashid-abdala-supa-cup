import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import {
  StatisticCard,
  ComparisonRow,
} from "../cards";

import {
  getStatistics,
  getComparisonStats,
} from "../../../data/champions/statistics";

export const FinalStatistics = ({ team }) => {

  if (!team?.matchStatistics?.length) return null;

  const statistics = getStatistics(team);
  const comparison = getComparisonStats(team);

  return (

    <AnimatedSection>

      <section className="space-y-10">

        {/* Heading */}

        <div className="text-center">

          <span
            className="
              font-bold
              uppercase
              tracking-[5px]
              text-amber-500
            "
          >
            Match Statistics
          </span>

          <h2
            className="
              mt-3
              text-4xl
              font-black
              text-slate-800
            "
          >
            Performance Breakdown
          </h2>

          <p
            className="
              mx-auto
              mt-4
              max-w-3xl
              leading-8
              text-slate-500
            "
          >
            A detailed statistical comparison showing how the champions
            performed throughout the final.
          </p>

        </div>

        {/* Statistic Cards */}

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {statistics.map((stat, index) => (

            <AnimatedCard
              key={stat.title}
              delay={0.1 + index * 0.08}
            >

              <StatisticCard
                {...stat}
              />

            </AnimatedCard>

          ))}

        </div>

        {/* Comparison */}

        {comparison.length > 0 && (

          <AnimatedCard delay={0.45}>

            <div
              className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-8
                shadow-xl
              "
            >

              <div
                className="
                  mb-8
                  flex
                  items-center
                  justify-between
                  border-b
                  border-slate-200
                  pb-5
                "
              >

                <h3
                  className="
                    text-2xl
                    font-black
                    text-slate-800
                  "
                >
                  Team Comparison
                </h3>

                <span
                  className="
                    rounded-full
                    bg-amber-100
                    px-4
                    py-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-[3px]
                    text-amber-600
                  "
                >
                  Match Stats
                </span>

              </div>

              <div className="space-y-6">

                {comparison.map((item) => (

                  <ComparisonRow
                    key={item.label}
                    {...item}
                  />

                ))}

              </div>

            </div>

          </AnimatedCard>

        )}

      </section>

    </AnimatedSection>

  );

};