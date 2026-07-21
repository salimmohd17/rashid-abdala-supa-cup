import { useParams } from "react-router-dom";
import { teams } from "../../../../data";

import {
  TeamHero,
  TeamStats,
  ClubInformation,
  SquadPreview,
  RecentForm,
} from ".";

export const TeamDetails = () => {
  const { id } = useParams();

  const team = teams.find(
    (team) => team.id === Number(id)
  );

  if (!team) {
    return (
      <section className="py-20 text-center">

        <h2 className="text-3xl font-bold text-slate-900">
          Team Not Found
        </h2>

        <p className="mt-3 text-slate-600">
          The team you're looking for doesn't exist.
        </p>

      </section>
    );
  }

  return (
    <section className="space-y-12">

      <TeamHero team={team} />

      <TeamStats team={team} />

      <ClubInformation team={team} />

      <SquadPreview team={team} />

      <RecentForm team={team} />

    </section>
  );
};