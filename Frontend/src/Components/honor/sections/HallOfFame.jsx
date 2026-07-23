import { useState } from "react";

import { hallOfFame } from "../../../Data/honor";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../ProfileModal";
import { SectionHeader } from "../SectionHeader";

export const HallOfFame = () => {

  const [selectedProfile, setSelectedProfile] = useState(null);

  return (

    <section className="bg-white py-20">

      <SectionHeader
        badge="Hall of Fame"
        title="Legends of the Tournament"
        description="
          Celebrating individuals whose dedication, leadership and passion
          have shaped the history and success of the Rashid Abdalla Super Cup.
        "
      />

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        "
      >

        {hallOfFame.map((person) => (

          <HonorCard
            key={person.id}
            year={person.year}
            image={person.image}
            title="Hall of Fame"
            name={person.name}
            subtitle={person.title}
            buttonText={person.button}
            onViewProfile={() => setSelectedProfile(person)}
          >

            <div className="space-y-3 text-sm">

              <div className="border-b border-slate-100 pb-3">

                <span className="block mb-2 font-semibold text-slate-500">
                  Contribution
                </span>

                <p className="leading-relaxed text-slate-700">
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

  <div className="flex justify-between text-sm">

    <span className="font-semibold text-slate-500">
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