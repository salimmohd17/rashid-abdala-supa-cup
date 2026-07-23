import { useState } from "react";

import { Button, SectionHeader } from "../../Shared";

import { SponsorsModal } from "../modals/SponsorsModal";
import { TeamRegistrationModal } from "../modals/TeamRegistrationModal";

export const CallToAction = () => {
  const [isRegistrationOpen, setRegistrationOpen] = useState(false);
  const [isSponsorOpen, setSponsorOpen] = useState(false);

  return (
    <>
      <section className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto max-w-6xl px-6 text-center">

          <SectionHeader
            badge="Join The Tournament"
            title="Become Part of the"
            subtitle="Rashid Abdalla Super Cup"
            description="Whether you're a football club looking to compete or an organization looking to support youth development through sport, we'd love to have you join the Rashid Abdalla Super Cup family."
            dark
          />

          <div className="mt-14 flex flex-col justify-center gap-5 sm:flex-row">

            <Button
              onClick={() => setRegistrationOpen(true)}
              variant="primary"
            >
              Register Your Team
            </Button>

            <Button
              onClick={() => setSponsorOpen(true)}
              variant="outline"
            >
              Become A Partner
            </Button>

          </div>

        </div>
      </section>

      <TeamRegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setRegistrationOpen(false)}
      />

      <SponsorsModal
        isOpen={isSponsorOpen}
        onClose={() => setSponsorOpen(false)}
      />
    </>
  );
};