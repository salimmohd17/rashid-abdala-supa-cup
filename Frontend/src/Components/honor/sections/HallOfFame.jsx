import { useState } from "react";

import { hallOfFame } from "../../../data/honor";

import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../profileModal/ProfileModal";
import { SectionHeader } from "../SectionHeader";

export const HallOfFame = () => {

  const [selectedProfile, setSelectedProfile] = useState(null);

  return (

    <section className="bg-white py-20">

      <AnimatedSection>

        <SectionHeader
          badge="Hall of Fame"
          title="Legends of the Tournament"
          description="
            Celebrating individuals whose dedication, leadership and passion
            have shaped the history and success of the Rashid Abdalla Super Cup.
          "
        />

      </AnimatedSection>

      <div
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-1
          gap-8
          px-6
          md:grid-cols-2
          lg:grid-cols-3
        "
      >

        {hallOfFame.map((person, index) => (

          <AnimatedCard
            key={person.id}
            delay={index * 0.15}
          >

            <HonorCard
              year={person.year}
              image={person.image}
              title="Hall of Fame"
              name={person.name}
              subtitle={person.title}
              buttonText={person.button}
              onViewProfile={() =>
                setSelectedProfile(person)
              }
            >

              <div className="space-y-4">

                <div
                  className="
                    rounded-2xl
                    bg-slate-50
                    p-4
                  "
                >

                  <h4
                    className="
                      mb-3
                      text-sm
                      font-bold
                      uppercase
                      tracking-[0.2em]
                      text-amber-500
                    "
                  >
                    Contribution
                  </h4>

                  <p
                    className="
                      text-sm
                      leading-7
                      text-slate-600
                    "
                  >
                    {person.contribution}
                  </p>

                </div>

                <Info
                  label="Active Since"
                  value={person.years}
                  highlight
                />

              </div>

            </HonorCard>

          </AnimatedCard>

        ))}

      </div>

      <ProfileModal
        profile={selectedProfile}
        isOpen={Boolean(selectedProfile)}
        onClose={() => setSelectedProfile(null)}
      />

    </section>

  );

};

const Info = ({
  label,
  value,
  highlight = false,
}) => (

  <div
    className="
      flex
      items-center
      justify-between
      rounded-xl
      bg-slate-50
      px-4
      py-3
    "
  >

    <span
      className="
        text-sm
        font-semibold
        text-slate-500
      "
    >
      {label}
    </span>

    <span
      className={
        highlight
          ? "font-bold text-amber-500"
          : "font-bold text-slate-800"
      }
    >
      {value}
    </span>

  </div>

);