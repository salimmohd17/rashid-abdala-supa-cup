import { FaUserTie } from "react-icons/fa";

import {
  AnimatedCard,
  AnimatedSection,
  SectionHeader,
} from "../../Shared";

import {
  OfficialCard,
  SummaryItem,
} from "../cards";

import {
  getOfficials,
  getOfficialsSummary,
} from "../../../data/champions/officials";

export const FinalReferee = ({ team }) => {

  if (!team?.final) return null;

  const officials = getOfficials(team);
  const summary = getOfficialsSummary(team);

  return (

    <section className="py-10">

      <SectionHeader
        badge="Match Officials"
        title="Officiating Team"
        description="
          The officials responsible for ensuring a fair,
          professional and well-managed Rashid Abdalla
          Super Cup Final.
        "
      />

      {/* Officials */}

      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-5
        "
      >

        {officials.map((official, index) => (

          <AnimatedCard
            key={official.title}
            delay={index * 0.08}
          >

            <OfficialCard
              {...official}
            />

          </AnimatedCard>

        ))}

      </div>

      {/* Summary */}

      <AnimatedSection delay={0.30}>

        <div
          className="
            mt-12
            rounded-3xl
            bg-gradient-to-r
            from-slate-900
            via-slate-800
            to-slate-900
            p-10
            text-white
            shadow-2xl
          "
        >

          <div
            className="
              mb-10
              flex
              items-center
              gap-5
            "
          >

            <div
              className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-amber-500/20
                text-3xl
                text-amber-400
              "
            >

              <FaUserTie />

            </div>

            <div>

              <p
                className="
                  text-sm
                  font-bold
                  uppercase
                  tracking-[4px]
                  text-amber-400
                "
              >
                Official Report
              </p>

              <h3
                className="
                  mt-1
                  text-3xl
                  font-black
                "
              >
                Match Officials Summary
              </h3>

            </div>

          </div>

          <div
            className="
              grid
              gap-8
              md:grid-cols-3
            "
          >

            {summary.map((item, index) => (

              <AnimatedCard
                key={item.label}
                delay={index * 0.10}
              >

                <SummaryItem
                  {...item}
                />

              </AnimatedCard>

            ))}

          </div>

        </div>

      </AnimatedSection>

    </section>

  );

};