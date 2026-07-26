import { useState } from "react";

import { bestGoalkeepers } from "../../../data/honor";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../ProfileModal";
import { SectionHeader } from "../SectionHeader";

export const BestGoalkeeper = () => {
  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <section className="py-20">

      <SectionHeader
        badge="Golden Gloves"
        title="Best Goalkeepers"
        description="
          Recognizing the goalkeepers whose incredible saves, leadership
          and clean sheets made the biggest difference during the tournament.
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
        {bestGoalkeepers.map((keeper) => (
          <HonorCard
            key={keeper.id}
            year={keeper.year}
            image={keeper.image}
            title="Golden Gloves"
            name={keeper.name}
            subtitle={keeper.team}
            buttonText="View Statistics"
            onViewProfile={() => setSelectedProfile(keeper)}
          >
            <Info
              label="Clean Sheets"
              value={keeper.cleanSheets}
            />

            <Info
              label="Saves"
              value={keeper.saves}
            />

            <Info
              label="Award"
              value={keeper.award}
              highlight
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