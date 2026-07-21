import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { callToAction } from "../../../constants";

export const CallToAction = () => {
  const {
    title,
    description,
    primaryButton,
    secondaryButton,
  } = callToAction;

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-16 text-center shadow-xl md:px-16"
        >
          <h2 className="text-3xl font-bold text-white md:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-amber-100">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <NavLink
              to={primaryButton.path}
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-amber-600 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100"
            >
              {primaryButton.text}

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>

            <NavLink
              to={secondaryButton.path}
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-white px-7 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-amber-600"
            >
              {secondaryButton.text}

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
};