import { useState } from "react";

import {
  AnimatedSection,
  Button,
  SectionHeader,
} from "../../Shared";

import { SponsorsModal } from "../modals/SponsorsModal";
import { TeamRegistrationModal } from "../modals/TeamRegistrationModal";

export const CallToAction = () => {
  const [isRegistrationOpen, setRegistrationOpen] = useState(false);
  const [isSponsorOpen, setSponsorOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 py-28 text-white">

        {/* Background */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f59e0b25,transparent_45%)]" />

        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        {/* Decorative Grid */}

        <div className="absolute inset-0 opacity-[0.03]">
          <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="relative container mx-auto max-w-6xl px-6">

          <AnimatedSection>

            <SectionHeader
              badge="Join The Tournament"
              title="Become Part of the"
              subtitle="Rashid Abdalla Super Cup"
              description="Whether you're a football club looking to compete or an organization looking to support youth development through sport, we'd love to have you join the Rashid Abdalla Super Cup family."
              dark
            />

            <div
              className="
                mt-14
                flex
                flex-col
                items-center
                justify-center
                gap-5
                sm:flex-row
              "
            >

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

          </AnimatedSection>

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