import { motion } from "framer-motion";

export const AnimatedImage = ({
  children,
  className = "",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      whileHover={{
        scale: 1.03,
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