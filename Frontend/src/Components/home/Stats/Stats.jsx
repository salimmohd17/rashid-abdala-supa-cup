import { tournamentStats } from "../../../constants";
import { StatCard } from ".";

export const Stats = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Tournament Statistics
          </h2>

          <p className="mt-4 text-slate-600">
            A quick overview of the Rashid Abdala Super Cup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tournamentStats.map((stat) => (
            <StatCard
              key={stat.id}
              stat={stat}
            />
          ))}
        </div>
      </div>
    </section>
  );
};