import {
  AnimatedSection,
  AnimatedHeading,
  AnimatedCard,
  AnimatedCounter,
} from "../../Shared";

import { fairPlay } from "../../../data/honor";

import { FairPlayCard } from "../cards/FairPlayCard";
import { SectionHeader } from "../SectionHeader";

export const FairPlay = () => {
  return (
    <AnimatedSection>

      <section className="bg-slate-50 py-20">

        <AnimatedHeading>

          <SectionHeader
            badge="Fair Play Award"
            title="Fair Play Champions"
            badgeColor="text-green-600"
            description="
              Celebrating clubs that demonstrated outstanding discipline,
              professionalism, respect and sportsmanship throughout the
              Rashid Abdalla Super Cup.
            "
          />

        </AnimatedHeading>

        <div
          className="
            mx-auto
            mt-16
            grid
            max-w-7xl
            grid-cols-1
            gap-10
            px-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >

          {fairPlay.map((team, index) => (

            <AnimatedCard
              key={team.id}
              delay={index * 0.12}
            >

              <FairPlayCard team={team} />

            </AnimatedCard>

          ))}

        </div>

        {/* Summary */}

        <AnimatedCard delay={0.5}>

          <div className="mx-auto mt-20 max-w-7xl px-6">

            <div
              className="
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-green-600
                via-emerald-500
                to-green-500
                p-10
                shadow-2xl
              "
            >

              <div
                className="
                  grid
                  gap-10
                  text-center
                  lg:grid-cols-3
                "
              >

                <Summary
                  value={fairPlay.length}
                  label="Award Winners"
                />

                <Summary
                  value={0}
                  label="Red Cards by Winners"
                />

                <Summary
                  text="Fair"
                  label="Respect • Discipline • Integrity"
                />

              </div>

            </div>

          </div>

        </AnimatedCard>

      </section>

    </AnimatedSection>
  );
};

const Summary = ({
  value,
  text,
  label,
}) => (
  <div>

    {text ? (

      <h3 className="text-5xl font-black">
        {text}
      </h3>

    ) : (

      <h3 className="text-5xl font-black">

        <AnimatedCounter end={value} />

      </h3>

    )}

    <p
      className="
        mt-3
        uppercase
        tracking-[0.2em]
        text-green-100
      "
    >
      {label}
    </p>

  </div>
);