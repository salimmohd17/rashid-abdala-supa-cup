import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { AwardCard } from "../cards";

import { getAwards } from "../../../data/champions/awards";

export const FinalAwards = ({ team }) => {

  if (!team?.final) return null;

  const awards = getAwards(team);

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
            Individual Awards
          </span>

          <h2
            className="
              mt-3
              text-4xl
              font-black
              text-slate-800
            "
          >
            Match Honors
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
            Celebrating the outstanding individual performances that
            defined the Rashid Abdalla Super Cup Final.
          </p>

        </div>

        {/* Awards */}

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
          "
        >

          {awards.map((award, index) => (

            <AnimatedCard
              key={award.title}
              delay={0.1 + index * 0.08}
            >

              <AwardCard
                {...award}
              />

            </AnimatedCard>

          ))}

        </div>

      </section>

    </AnimatedSection>

  );

};