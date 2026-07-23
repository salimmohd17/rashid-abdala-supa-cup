import { useState } from "react";
import TeamRegistrationModal from "./TeamRegistrationModal";
import SponsorModal from "./SponsorsModal";

export function CTA() {
  const [teamModal, setTeamModal] = useState(false);
  const [sponsorModal, setSponsorModal] = useState(false);

  return (
    <>
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <span className="inline-block bg-amber-500 text-slate-900 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest">
            Join The Tournament
          </span>

          <h2 className="text-5xl font-black mt-6">
            Become Part of the
            <span className="block text-amber-400">
              Rashid Abdalla Super Cup
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-slate-300 leading-8 text-lg">
            Whether you're a football club looking to compete or an
            organization looking to support youth development through sport,
            we'd love to have you join the Rashid Abdalla Super Cup family.
          </p>

          <div className="mt-12 flex flex-col md:flex-row justify-center gap-6">

            {/* Register */}

            <button
              onClick={() => setTeamModal(true)}
              className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition"
            >
              Register Your Team
            </button>

            {/* Sponsor */}

            <button
              onClick={() => setSponsorModal(true)}
              className="border-2 border-white hover:bg-white hover:text-slate-900 px-10 py-4 rounded-xl font-bold text-lg transition"
            >
              Become A Partner
            </button>

          </div>

        </div>
      </section>

      {/* TEAM MODAL */}

      <TeamRegistrationModal
        isOpen={teamModal}
        onClose={() => setTeamModal(false)}
      />

      {/* SPONSOR MODAL */}

      <SponsorModal
        isOpen={sponsorModal}
        onClose={() => setSponsorModal(false)}
      />
    </>
  );
}