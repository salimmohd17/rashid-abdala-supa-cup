import { useState } from "react";

import {
  AnimatedSection,
  SectionHeader,
} from "../../Shared";

import { ProfileModal } from "../modals/ProfileModal";

import { organizers } from "../../../data/about";
import { OrganizerCard } from "../cards/OrganizerCard";

export const Organizers = () => {
  const [selectedOrganizer, setSelectedOrganizer] = useState(null);

  const openProfile = (organizer) => {
    setSelectedOrganizer(organizer);
  };

  const closeProfile = () => {
    setSelectedOrganizer(null);
  };

  return (
    <>
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto max-w-7xl px-6">

          <AnimatedSection>

            <SectionHeader
              badge="Organizing Team"
              title="Meet The"
              subtitle="Organizers"
              description="The dedicated team working behind the scenes to make the Rashid Abdalla Super Cup one of the most successful community football tournaments."
            />

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

              {organizers.map((organizer, index) => (
                <OrganizerCard
                  key={organizer.id}
                  organizer={organizer}
                  delay={index * 0.08}
                  onViewProfile={() => openProfile(organizer)}
                />
              ))}

            </div>

          </AnimatedSection>

        </div>
      </section>

      <ProfileModal
        person={selectedOrganizer}
        isOpen={Boolean(selectedOrganizer)}
        onClose={closeProfile}
      />
    </>
  );
};