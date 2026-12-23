import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

import { ContactForm } from ".";

const contactInfo = [
  {
    id: 1,
    icon: <FaMapMarkerAlt />,
    title: "Tournament Office",
    value: (
      <>
        Rashid Abdalla Foundation
        <br />
        Kombani, Kwale County
        <br />
        Kenya
      </>
    ),
  },
  {
    id: 2,
    icon: <FaPhoneAlt />,
    title: "Phone",
    value: "+254 726 038 570",
  },
  {
    id: 3,
    icon: <FaEnvelope />,
    title: "Email",
    value: "info@rashidabdallasupercup.co.ke",
  },
  {
    id: 4,
    icon: <FaClock />,
    title: "Office Hours",
    value: (
      <>
        Monday - Friday
        <br />
        8:00 AM - 5:00 PM
      </>
    ),
  },
];

 export const ContactContent = () => {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-amber-600">
            Tournament Office
          </span>

          <h2 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
            Let's Talk Football
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Whether you're a club, player, supporter, sponsor,
            volunteer or media partner, we'd love to hear from
            you. Reach out and our organizing committee will
            respond as soon as possible.
          </p>

          <div className="mt-10 space-y-5">

            {contactInfo.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ x: 8 }}
                className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-xl text-amber-500">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 leading-7 text-slate-600">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </motion.div>

        {/* Form */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <ContactForm />
        </motion.div>

      </div>
    </section>
  );
};

