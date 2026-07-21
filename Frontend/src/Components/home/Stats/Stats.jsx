import { tournamentStats } from "../../../constants";
import { StatCard } from ".";

export const Stats = () => {
  return (
    <section
      id="statistics"
      className="bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Tournament Statistics
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Celebrating the passion, competition, and achievements of the
            Rashid Abdallah Super Cup through key tournament milestones.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-5">
          {tournamentStats.map((stat, index) => (
                    <StatCard
                      key={stat.id}
                      stat={stat}
                      index={index}
                    />
                  ))}
        </div>

      </div>
    </section>
  );
};