import { NavLink } from "react-router-dom";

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
      "bg-amber-500 text-white hover:bg-amber-600",

    secondary:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100",

    outline:
      "border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white",

    danger:
      "bg-red-500 text-white hover:bg-red-600",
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
      <NavLink
        to={to}
        className={classes}
      >
        {children}
      </NavLink>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
};