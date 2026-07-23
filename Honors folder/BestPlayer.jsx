import { HonorCard } from "./HonorCard";
import { bestPlayers } from "../Data/bestPlayers";
import ProfileModal from "../shared/ProfileModal";
import { useState } from "react";
export default function BestPlayer() {
  const [selectedPerson, setSelectedPerson] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="py-20">
      <div className="text-center mb-14">
        <span className="text-amber-500 uppercase font-bold tracking-widest">
          Best Player
        </span>

        <h2 className="text-4xl font-extrabold text-slate-800 mt-3">
          Tournament MVPs
        </h2>

        <p className="mt-4 text-slate-500 max-w-3xl mx-auto">
          Celebrating the players whose outstanding performances inspired
          their teams and entertained football fans throughout the tournament.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {bestPlayers.map((player) => (
          <HonorCard
            key={player.id}
            year={player.year}
            image={player.image}
            title="Best Player"
            name={player.name}
            subtitle={player.team}
            buttonText="View Statistics"
            onViewProfile={()=>{
              setSelectedPerson(player);
              setIsModalOpen(true);
            }}
          >
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Position
                </span>

                <span className="font-bold">
                  {player.position}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Team
                </span>

                <span className="font-bold">
                  {player.team}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Goals
                </span>

                <span className="font-bold text-amber-500">
                  {player.goals}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Assists
                </span>

                <span className="font-bold">
                  {player.assists}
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