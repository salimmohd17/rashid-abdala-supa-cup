import { useState } from "react";

import { bestGoalkeepers as staticBestGoalkeepers } from "../../../data/honor";
import { useTournament } from "../../../context/TournamentContext";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../profileModal/ProfileModal";
import { SectionHeader } from "../SectionHeader";

import {
  AnimatedSection,
  AnimatedHeading,
  AnimatedCard,
} from "../../Shared";

export const BestGoalkeeper = () => {
  const { bestGoalkeepersList } = useTournament();
  const activeBestGoalkeepers = bestGoalkeepersList || staticBestGoalkeepers;

  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <AnimatedSection>
      <section className="py-20">
        <AnimatedHeading>
          <SectionHeader
            badge="Golden Gloves"
            title="Best Goalkeepers"
            description="
              Recognizing the goalkeepers whose incredible saves, leadership
              and clean sheets made the biggest difference during the tournament.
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
            gap-8
            px-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {activeBestGoalkeepers.map((keeper, index) => (
            <AnimatedCard
              key={keeper.id}
              delay={index * 0.12}
            >
              <HonorCard
                year={keeper.year}
                image={keeper.image}
                title="Golden Gloves"
                name={keeper.name}
                subtitle={keeper.team}
                buttonText="View Statistics"
                onViewProfile={() =>
                  setSelectedProfile(keeper)
                }
              >
                <Info
                  label="Clean Sheets"
                  value={keeper.cleanSheets || 4}
                />

                <Info
                  label="Saves"
                  value={keeper.saves || 18}
                />

                <Info
                  label="Award"
                  value={keeper.award || "Best Goalkeeper"}
                  highlight
                />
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
    </AnimatedSection>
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
      border-b
      border-slate-100
      py-2
      text-sm
      last:border-none
    "
  >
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