import { motion } from "framer-motion";
import CountUp from "react-countup";

const CountUpComponent = CountUp?.default ?? CountUp;

export const StatCard = ({ stat, index }) => {
  const { icon: Icon, value, label, suffix } = stat;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -10,
        scale: 1.04,
      }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"
    >
      {/* Decorative Glow */}
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-amber-100 opacity-40 blur-2xl transition-all duration-300 group-hover:scale-150" />

      {/* Icon */}
      <div className="mb-6 flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 transition-all duration-300 group-hover:bg-amber-500 group-hover:rotate-12">
          <Icon className="text-4xl text-amber-500 transition-colors duration-300 group-hover:text-white" />
        </div>
      </div>

      {/* Number */}
      <h3 className="text-4xl font-extrabold text-slate-900">
        <CountUpComponent
          end={value}
          duration={2.5}
          suffix={suffix || ""}
          enableScrollSpy
          scrollSpyOnce
        />
      </h3>

      {/* Label */}
      <p className="mt-3 text-lg font-medium text-slate-600">
        {label}
      </p>
    </motion.div>
  );
};