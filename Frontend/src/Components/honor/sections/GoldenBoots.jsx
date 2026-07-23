import { useState } from "react";

import { goldenBoots } from "../../../Data/honor";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../ProfileModal";
import { SectionHeader } from "../SectionHeader";

export const GoldenBoots = () => {

  const [selectedProfile, setSelectedProfile] = useState(null);

  return (

    <section className="bg-white py-20">

      <SectionHeader
        badge="Golden Boot"
        title="Top Goal Scorers"
        description="
          Awarded to the tournament's highest goal scorer whose finishing
          ability made the biggest impact throughout the competition.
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

        {goldenBoots.map((player) => (

          <HonorCard
            key={player.id}
            year={player.year}
            image={player.image}
            title="Golden Boot"
            name={player.name}
            subtitle={player.team}
            buttonText="View Statistics"
            onViewProfile={() => setSelectedProfile(player)}
          >

            <Info
              label="Goals"
              value={player.goals}
              highlight
            />

            <Info
              label="Assists"
              value={player.assists}
            />

            <Info
              label="Matches"
              value={player.matches}
            />

            <Info
              label="Goals / Match"
              value={player.average}
              green
            />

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
  green = false,
}) => (

  <div className="flex justify-between items-center text-sm">

    <span className="font-semibold text-slate-500">
      {label}
    </span>

    <span
      className={
        highlight
          ? "font-bold text-amber-500"
          : green
          ? "font-bold text-green-600"
          : "font-bold text-slate-800"
      }
    >
      {value}
    </span>

  </div>

);