import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaDirections,
} from "react-icons/fa";

const officeInfo = [
  {
    id: 1,
    icon: <FaMapMarkerAlt />,
    title: "Address",
    value: (
      <>
        Rashid Abdalla Foundation
        <br />
        Ukunda, Kwale County
        <br />
        Kenya
      </>
    ),
  },
  {
    id: 2,
    icon: <FaPhoneAlt />,
    title: "Phone",
    value: "+254 707 776 468",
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
        Monday – Friday
        <br />
        8:00 AM – 5:00 PM
      </>
    ),
  },
];

export const ContactLocation = () => {
  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-amber-600">
            Find Us
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Visit Our Office
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            Visit the Rashid Abdalla Super Cup Secretariat for
            registration, sponsorship enquiries, media accreditation
            and tournament assistance.
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Map */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl"
          >
            <iframe
              title="Tournament Office"
              src="https://maps.google.com/maps?q=Ukunda,%20Kwale,%20Kenya&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[500px] w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </motion.div>

          {/* Info */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-slate-50 p-10 shadow-xl"
          >
            <h3 className="text-3xl font-bold text-slate-900">
              Office Information
            </h3>

            <div className="mt-10 space-y-8">

              {officeInfo.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-xl text-amber-500">
                    {item.icon}
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="mt-2 leading-7 text-slate-600">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            <a
              href="https://maps.google.com/?q=Ukunda,Kenya"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-amber-500 px-8 py-4 font-semibold text-white transition hover:bg-amber-600 hover:shadow-lg"
            >
              <FaDirections />
              Open in Google Maps
            </a>

          </motion.div>

        </div>

      </div>

    </section>
  );
};