import { HonorCard } from "./HonorCard";
import { hallOfFame } from "../Data/hallOfFame";
import ProfileModal from "../shared/ProfileModal";
import { useState } from "react";
export default function HallOfFame() {
  const [selectedPerson, setSelectedPerson] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <span className="text-amber-500 uppercase font-bold tracking-widest">
          Hall of Fame
        </span>

        <h2 className="text-4xl font-extrabold text-slate-800 mt-3">
          Legends of the Tournament
        </h2>

        <p className="mt-4 text-slate-500 max-w-3xl mx-auto">
          Celebrating individuals whose dedication, leadership and passion have
          shaped the history and success of the Rashid Abdalla Super Cup.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hallOfFame.map((person) => (
          <HonorCard
            key={person.id}
            year={person.year}
            image={person.image}
            title="Hall of Fame"
            name={person.name}
            subtitle={person.title}
            buttonText={person.button}
            onViewProfile={()=>{
              setSelectedPerson(person);
              setIsModalOpen(true);
            }}
          >
            <div className="space-y-3 text-sm">
              <div className="border-b border-slate-100 pb-3">
                <span className="font-semibold text-slate-500 block mb-2">
                  Contribution
                </span>

                <p className="text-slate-700 leading-relaxed">
                  {person.contribution}
                </p>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-500">
                  Active Since
                </span>

                <span className="font-bold text-amber-500">
                  {person.years}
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