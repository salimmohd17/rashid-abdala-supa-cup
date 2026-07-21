import { motion } from "framer-motion";

import {
  ContactContent,
  ContactLocation,
} from "../../Components/contact";

import { PageHero } from "../../Components/Shared";

import { tournamentStats } from "../../data/tournament";

export const Contact = () => {
  return (
    <main className="bg-slate-50">

      {/* Hero */}

      <PageHero
        badge="Contact Us"
        title="Rashid Abdalla Super Cup"
        description="We'd love to hear from you. Contact the tournament secretariat for fixtures, player registration, sponsorship opportunities, media accreditation and general enquiries."
        backgroundImage="/images/heroes/contact.webp"
      />

      {/* Tournament Stats */}

      <section className="-mt-12 relative z-10 pb-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">

            {tournamentStats.map((stat) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: stat.id * 0.08,
                }}
                className="rounded-2xl bg-white p-6 text-center shadow-lg"
              >
                <div className="mb-3 flex justify-center">
                  <stat.icon className="text-3xl text-amber-500" />
                </div>

                <h3 className="text-3xl font-bold text-slate-900">
                  {stat.value}
                  {stat.suffix}
                </h3>

                <p className="mt-2 text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Contact Content */}

      <ContactContent />

      {/* Map */}

      <ContactLocation />

    </main>
  );
};

export default Contact;