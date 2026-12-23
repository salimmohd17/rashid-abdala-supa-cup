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
      className="space-y-6 sm:space-y-8"
    >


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
        <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {heroContent.title}
        </h1>

        <h2 className="text-xl font-bold text-amber-400 sm:text-2xl md:text-3xl">
          {heroContent.subtitle}
        </h2>
      </motion.div>

      {/* Description */}

      <motion.p
        className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 md:text-xl"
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