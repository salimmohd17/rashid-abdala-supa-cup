import { motion } from "framer-motion";
import heroImage from "../../../assets/images/rashid.jpg";

export const HeroImage = () => {
  return (
    <motion.div
      className="relative flex justify-center lg:justify-end"
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.9,
        delay: 0.4,
        ease: "easeOut",
      }}
    >
      {/* Amber Glow */}
      <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-amber-500/20 blur-3xl" />

      {/* Green Glow */}
      <div className="absolute -bottom-8 -right-8 h-56 w-56 rounded-full bg-green-500/10 blur-3xl" />

      {/* Decorative Circle */}
      <div className="absolute right-6 top-8 h-8 w-8 rounded-full bg-amber-400" />

      {/* Decorative Circle */}
      <div className="absolute -left-4 bottom-12 h-5 w-5 rounded-full bg-white/40" />

      {/* Floating Image */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm"
      >
        <img
          src={heroImage}
          alt="Rashid Abdallah Super Cup"
          className="w-full max-w-[300px] transition-transform duration-700 group-hover:scale-105 sm:max-w-md lg:max-w-lg"
        />
      </motion.div>
    </motion.div>
  );
};