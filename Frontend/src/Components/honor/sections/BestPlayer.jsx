import { useState } from "react";

import { bestPlayers } from "../../../data/honor";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../ProfileModal";
import { SectionHeader } from "../SectionHeader";

export const BestPlayer = () => {
  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <section className="py-20">

      <SectionHeader
        badge="Best Player"
        title="Tournament MVPs"
        description="
          Celebrating the players whose outstanding performances inspired
          their teams and entertained football fans throughout the tournament.
        "
      />

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          max-w-7xl
          mx-auto
          px-6
        "
      >

        {bestPlayers.map((player) => (

          <HonorCard
            key={player.id}
            year={player.year}
            image={player.image}
            title="Best Player"
            name={player.name}
            subtitle={player.team}
            buttonText="View Statistics"
            onViewProfile={() => setSelectedProfile(player)}
          >

            <Info
              label="Position"
              value={player.position}
            />

            <Info
              label="Team"
              value={player.team}
            />

            <Info
              label="Goals"
              value={player.goals}
              highlight
            />

            <Info
              label="Assists"
              value={player.assists}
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