import { motion } from "framer-motion";

export const SponsorCard = ({ sponsor, index = 0 }) => {
  const {
    name,
    logo,
    category,
    icon: Icon,
  } = sponsor;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      whileHover={{ y: -5 }}
      className="group flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-lg"
    >
      {/* Logo */}

      <div className="flex h-24 items-center justify-center">
        <img
          src={logo}
          alt={name}
          className="max-h-16 w-auto object-contain grayscale transition-all duration-500 group-hover:scale-110 group-hover:grayscale-0"
        />
      </div>

      {/* Sponsor Name */}

      <h3 className="mt-4 text-center text-lg font-semibold text-slate-900">
        {name}
      </h3>

      {/* Category */}

      <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
        <Icon className="text-xs" />
        {category}
      </span>
    </motion.article>
  );
};