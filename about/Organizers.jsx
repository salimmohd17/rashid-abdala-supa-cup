import { useState } from "react";
import { organizers } from "../Data/organizers";
import { OrganizerCard } from "./OrganizerCard";
import ProfileModal from "../Shared/ProfileModal";

export function Organizers() {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-block bg-amber-100 text-amber-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
              Organizing Team
            </span>

            <h2 className="text-4xl font-black text-slate-800 mt-5">
              Meet the Organizers
            </h2>

            <p className="max-w-3xl mx-auto mt-5 text-slate-500 leading-8">
              The dedicated team working tirelessly behind the scenes to make
              the Rashid Abdalla Super Cup one of the most successful community
              football tournaments in the region.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {organizers.map((organizer) => (
              <OrganizerCard
                key={organizer.id}
                organizer={organizer}
                onViewProfile={() => {
                  setSelectedPerson(organizer);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      <ProfileModal
        person={selectedPerson}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedPerson(null);
        }}
      />
    </>
  );
}