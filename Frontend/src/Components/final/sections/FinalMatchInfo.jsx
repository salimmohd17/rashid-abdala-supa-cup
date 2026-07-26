import { MatchInfoCard } from "../cards/MatchInfoCard";
import { getMatchInfo } from "../../../data/champions/matchInfo";

export const FinalMatchInfo = ({ team }) => {
  if (!team?.final) return null;

  const cards = getMatchInfo(team);

  return (
    <section className="space-y-10">

      <div className="text-center">

        <span className="font-bold uppercase tracking-[5px] text-amber-500">
          Match Information
        </span>

        <h2 className="mt-3 text-4xl font-black text-slate-800">
          Final Match Details
        </h2>

        <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
          Every important detail from the championship match including
          the venue, attendance, kickoff time, referee and official
          match information.
        </p>

      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {cards.map((card) => (
          <MatchInfoCard
            key={card.title}
            {...card}
          />
        ))}

      </div>

    </section>
  );
};