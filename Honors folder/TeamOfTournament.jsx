import { teamOfTournament } from "../Data/teamOfTournament";
import TeamOfTournamentCard from "./TeamOfTournamentCard";

export default function TeamOfTournament() {
  return (
    <section className="py-20 bg-white">
      {/* Header */}

      <div className="text-center mb-14">
        <span className="uppercase tracking-widest font-bold text-amber-500">
          Team of the Tournament
        </span>

        <h2 className="text-4xl font-black text-slate-800 mt-3">
          Best XI
        </h2>

        <p className="text-slate-500 mt-4 max-w-3xl mx-auto">
          The eleven outstanding players selected for their exceptional
          performances throughout the Rashid Abdalla Super Cup.
        </p>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {teamOfTournament.map((team) => (
          <TeamOfTournamentCard
            key={team.id}
            team={team}
          />
        ))}
      </div>
    </section>
  );
}