import { NavLink } from "react-router-dom";

export const Button = ({
  to,
  children,
  variant = "primary",
}) => {
  const styles = {
    primary:
      "bg-amber-500 text-white hover:bg-amber-600",
    outline:
      "border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white",
  };

  if (to) {
    return (
      <NavLink
        to={to}
        className={`inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-all duration-300 ${styles[variant]}`}
      >
        {children}
      </NavLink>
    );
  }

  return (
    <button
      className={`rounded-xl px-6 py-3 font-semibold transition-all duration-300 ${styles[variant]}`}
    >
      {children}
    </button>
  );
};