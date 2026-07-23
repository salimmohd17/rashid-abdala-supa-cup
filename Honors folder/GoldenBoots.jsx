import { HonorCard } from "./HonorCard";
import { goldenBoots } from "../Data/goldenBoots";
import ProfileModal from "../shared/ProfileModal";
import { useState } from "react";
export default function GoldenBoots() {
  const [selectedPerson, setSelectedPerson] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <span className="text-amber-500 uppercase font-bold tracking-widest">
          Golden Boot
        </span>

        <h2 className="text-4xl font-extrabold text-slate-800 mt-3">
          Top Goal Scorers
        </h2>

        <p className="mt-4 text-slate-500 max-w-3xl mx-auto">
          Awarded to the tournament's highest goal scorer whose finishing
          ability made the biggest impact throughout the competition.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {goldenBoots.map((player) => (
          <HonorCard
            key={player.id}
            year={player.year}
            image={player.image}
            title="Golden Boot"
            name={player.name}
            subtitle={player.team}
            buttonText={player.button}
            onViewProfile={()=>{
              setSelectedPerson(player);
              setIsModalOpen(true);
            }}
          >
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <span className="font-semibold text-slate-500">
                  Goals
                </span>

                <span className="font-bold text-amber-500">
                  {player.goals}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <span className="font-semibold text-slate-500">
                  Assists
                </span>

                <span className="font-bold text-slate-800">
                  {player.assists}
                </span>
              </div>

              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <span className="font-semibold text-slate-500">
                  Matches
                </span>

                <span className="font-bold text-slate-800">
                  {player.matches}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-500">
                  Goals / Match
                </span>

                <span className="font-bold text-green-600">
                  {player.average}
                </span>
              </div>
            </div>
          </HonorCard>
        ))}
      </div>

      {/* Profile Modal */}
            <ProfileModal
              person={selectedPerson}
              isOpen={isModalOpen}
              onClose={() => {
                setIsModalOpen(false);
                setSelectedPerson(null);
              }}
            />
    </section>
  );
}