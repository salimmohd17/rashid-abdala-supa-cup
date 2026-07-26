import { TimelineCard } from "../cards";
import { getTimeline } from "../../../data/champions/timeline";

export const FinalTimeline = ({ team }) => {
  if (!team?.timeline?.length) return null;

  const timeline = getTimeline(team);

  return (
    <section className="space-y-10">

      <div className="text-center">

        <span className="font-bold uppercase tracking-[5px] text-amber-500">
          Match Timeline
        </span>

        <h2 className="mt-3 text-4xl font-black text-slate-800">
          Every Key Moment
        </h2>

        <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
          Follow the complete sequence of events from kickoff
          to the final whistle.
        </p>

      </div>

      <div className="space-y-8">

        {timeline.map((event) => (

          <TimelineCard
            key={event.id}
            {...event}
          />

        ))}

      </div>

    </section>
  );
};