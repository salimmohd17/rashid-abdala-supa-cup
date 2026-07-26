import { StatisticCard, ComparisonRow } from "../cards";
import { getStatistics, getComparisonStats } from "../../../data/champions/statistics";

export const FinalStatistics = ({ team }) => {
  if (!team?.matchStatistics?.length) return null;

  const statistics = getStatistics(team);
  const comparison = getComparisonStats(team);

  return (
    <section className="space-y-10">

      {/* Heading */}

      <div className="text-center">

        <span className="font-bold uppercase tracking-[5px] text-amber-500">
          Match Statistics
        </span>

        <h2 className="mt-3 text-4xl font-black text-slate-800">
          Performance Breakdown
        </h2>

        <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
          A detailed statistical comparison showing how the champions
          performed throughout the final.
        </p>

      </div>

      {/* Statistic Cards */}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {statistics.map((stat) => (

          <StatisticCard
            key={stat.title}
            {...stat}
          />

        ))}

      </div>

      {/* Comparison */}

      {comparison.length > 0 && (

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

          <h3 className="mb-8 text-2xl font-black text-slate-800">
            Team Comparison
          </h3>

          <div className="space-y-6">

            {comparison.map((item) => (

              <ComparisonRow
                key={item.label}
                {...item}
              />

            ))}

          </div>

        </div>

      )}

    </section>
  );
};