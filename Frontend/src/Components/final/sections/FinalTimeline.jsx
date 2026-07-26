import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { TimelineCard } from "../cards";

import { getTimeline } from "../../../data/champions/timeline";

export const FinalTimeline = ({ team }) => {

  if (!team?.timeline?.length) return null;

  const timeline = getTimeline(team);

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
            Match Timeline
          </span>

          <h2
            className="
              mt-3
              text-4xl
              font-black
              text-slate-800
            "
          >
            Every Key Moment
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
            Follow the complete sequence of events from kickoff
            to the final whistle.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div
            className="
              absolute
              left-6
              top-0
              bottom-0
              hidden
              w-1
              rounded-full
              bg-gradient-to-b
              from-amber-400
              via-amber-500
              to-orange-500
              md:block
            "
          />

          <div className="space-y-8">

            {timeline.map((event, index) => (

              <AnimatedCard
                key={event.id}
                delay={0.1 + index * 0.08}
              >

                <TimelineCard
                  {...event}
                />

              </AnimatedCard>

            ))}

          </div>

        </div>

      </section>

    </AnimatedSection>

  );

};