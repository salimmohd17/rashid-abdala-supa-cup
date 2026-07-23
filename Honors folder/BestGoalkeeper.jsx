import { HonorCard } from "./HonorCard";
import { bestGoalkeepers } from "../Data/bestGoalkeepers";
import ProfileModal from "../shared/ProfileModal";
import { useState } from "react";

export default function BestGoalkeeper() {
  const [selectedPerson, setSelectedPerson] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="py-20">
      <div className="text-center mb-14">
        <span className="text-amber-500 uppercase font-bold tracking-widest">
          Golden Gloves
        </span>

        <h2 className="text-4xl font-extrabold text-slate-800 mt-3">
          Best Goalkeepers
        </h2>

        <p className="mt-4 text-slate-500 max-w-3xl mx-auto">
          Recognizing the goalkeepers whose incredible saves, leadership and
          clean sheets made the biggest difference during the tournament.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {bestGoalkeepers.map((keeper) => (
          <HonorCard
            key={keeper.id}
            year={keeper.year}
            image={keeper.image}
            title="Golden Gloves"
            name={keeper.name}
            subtitle={keeper.team}
            buttonText={keeper.button}
            onViewProfile={() => {
            setSelectedPerson(keeper);
            setIsModalOpen(true);
        }}
          >
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Clean Sheets
                </span>

                <span className="font-bold">
                  {keeper.cleanSheets}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Saves
                </span>

                <span className="font-bold">
                  {keeper.saves}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold text-slate-500">
                  Award
                </span>

                <span className="font-bold text-amber-500">
                  {keeper.award}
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