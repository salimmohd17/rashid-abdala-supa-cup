import { useState } from "react";

import { bestPlayers as staticBestPlayers } from "../../../data/honor";
import { useTournament } from "../../../context/TournamentContext";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../profileModal/ProfileModal";
import { SectionHeader } from "../SectionHeader";

import {
  AnimatedSection,
  AnimatedHeading,
  AnimatedCard,
} from "../../Shared";

export const BestPlayer = () => {
  const { bestPlayersList } = useTournament();
  const activeBestPlayers = bestPlayersList || staticBestPlayers;

  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <AnimatedSection>
      <section className="py-20">
        <AnimatedHeading>
          <SectionHeader
            badge="Best Player"
            title="Tournament MVPs"
            description="
              Celebrating the players whose outstanding performances inspired
              their teams and entertained football fans throughout the tournament.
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
          {activeBestPlayers.map((player, index) => (
            <AnimatedCard
              key={player.id}
              delay={index * 0.12}
            >
              <HonorCard
                year={player.year}
                image={player.image}
                title="Best Player"
                name={player.name}
                subtitle={player.team}
                buttonText="View Statistics"
                onViewProfile={() =>
                  setSelectedProfile(player)
                }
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