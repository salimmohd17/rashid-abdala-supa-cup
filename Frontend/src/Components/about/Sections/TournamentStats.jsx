import { SectionHeader } from "../../Shared";
import { tournamentStats } from "../Data/tournamentStats";
import { StatCard } from "../cards/StatCard";

export const TournamentStats = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="container mx-auto max-w-7xl px-6">

        <SectionHeader
          badge="Tournament Statistics"
          title="Rashid Abdalla Super Cup"
          subtitle="In Numbers"
          description="Every edition has strengthened football development, nurtured young talent, united communities, and created unforgettable football moments."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {tournamentStats.map((stat) => (
            <StatCard
              key={stat.id}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}

        </div>

      </div>
    </section>
  );
};