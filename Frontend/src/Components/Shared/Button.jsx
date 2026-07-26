import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export const Button = ({
  to,
  children,
  variant = "primary",
  type = "button",
  onClick,
  className = "",
  disabled = false,
}) => {
  const styles = {
    primary:
      "bg-amber-500 text-white hover:bg-amber-600 shadow-lg hover:shadow-xl",

    secondary:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100",

    outline:
      "border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white",

    danger:
      "bg-red-500 text-white hover:bg-red-600 shadow-lg hover:shadow-xl",
  };

  const classes = `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    px-6
    py-3
    font-semibold
    transition-all
    duration-300
    disabled:cursor-not-allowed
    disabled:opacity-60
    ${styles[variant]}
    ${className}
  `;

  if (to) {
    return (
      <motion.div
        whileHover={{
          scale: 1.05,
          y: -2,
        }}
        whileTap={{
          scale: 0.96,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 18,
        }}
      >
        <NavLink
          to={to}
          className={classes}
        >
          {children}
        </NavLink>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={
        disabled
          ? {}
          : {
              scale: 1.05,
              y: -2,
            }
      }
      whileTap={
        disabled
          ? {}
          : {
              scale: 0.96,
            }
      }
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 18,
      }}
      className={classes}
    >
      {children}
    </motion.button>
  );
};