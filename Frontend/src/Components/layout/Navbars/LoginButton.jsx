import { Link } from "react-router-dom";
import { FaRightToBracket } from "react-icons/fa6";

export const LoginButton = ({ isScrolled }) => {
  return (
    <Link
      to="/login"
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-lg px-6 py-2.5 font-semibold transition-all duration-300 hover:-translate-y-1 ${
        isScrolled
          ? "bg-amber-500 text-white shadow-md hover:bg-amber-600 hover:shadow-xl"
          : "border-2 border-white text-white hover:bg-white hover:text-slate-900"
      }`}
    >
      {/* Shine Effect */}

      <span
        className={`absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full ${
          isScrolled ? "" : "hidden"
        }`}
      />

      {/* Button Content */}

      <span className="relative flex items-center gap-2">
        <FaRightToBracket className="transition-transform duration-300 group-hover:translate-x-1" />

        Login
      </span>
    </Link>
  );
};