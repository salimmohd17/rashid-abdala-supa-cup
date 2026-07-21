import { motion } from "framer-motion";
import { heroContent } from "../../../constants";
import { HeroButtons } from ".";

export const HeroContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className="space-y-8"
    >
      {/* Tournament Badge */}

      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.2,
          duration: 0.5,
        }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-amber-400">
          🏆 {heroContent.badge}
        </span>
      </motion.div>

      {/* Heading */}

      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.4,
          duration: 0.6,
        }}
      >
        <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
          {heroContent.title}
        </h1>

        <h2 className="text-2xl font-bold text-amber-400 md:text-3xl">
          {heroContent.subtitle}
        </h2>
      </motion.div>

      {/* Description */}

      <motion.p
        className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.7,
          duration: 0.6,
        }}
      >
        {heroContent.description}
      </motion.p>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.9,
          duration: 0.6,
        }}
      >
        <HeroButtons />
      </motion.div>
    </motion.div>
  );
};