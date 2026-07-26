import { motion } from "framer-motion";

export const AnimatedHeading = ({
  children,
  className = "",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};