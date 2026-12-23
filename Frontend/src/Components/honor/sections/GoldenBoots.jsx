import { useState } from "react";

import { goldenBoots as staticGoldenBoots } from "../../../data/honor";
import { useTournament } from "../../../context/TournamentContext";

import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { HonorCard } from "../cards/HonorCard";
import { ProfileModal } from "../profileModal/ProfileModal";
import { SectionHeader } from "../SectionHeader";

export const GoldenBoots = () => {
  const { goldenBootsList } = useTournament();
  const activeGoldenBoots = goldenBootsList || staticGoldenBoots;

  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-20">
      <AnimatedSection>
        <SectionHeader
          badge="Golden Boot"
          title="Top Goal Scorers"
          description="
            Awarded to the tournament's highest goal scorer whose finishing
            ability made the biggest impact throughout the competition.
          "
        />
      </AnimatedSection>

      <div
        className="
          mx-auto
          mt-14
          grid
          max-w-7xl
          grid-cols-1
          gap-8
          px-6
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        {activeGoldenBoots.map((player, index) => (
          <AnimatedCard
            key={player.id}
            delay={index * 0.15}
          >
            <HonorCard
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
                value={player.assists || 0}
              />

              <Info
                label="Matches"
                value={player.matches || 7}
              />

              <Info
                label="Goals / Match"
                value={player.average || (player.goals ? (player.goals / 7).toFixed(2) : "1.0")}
                green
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
  );
};

const Info = ({
  label,
  value,
  highlight = false,
  green = false,
}) => (
  <div className="flex items-center justify-between text-sm">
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
