import { Link } from "react-router-dom";
import logos from "../../../assets/images/logos.jpg";

export const Logo = ({ isScrolled }) => {
  return (
    <Link
      to="/"
      className="group flex min-w-0 items-center gap-2 transition-transform duration-300 hover:scale-105 sm:gap-3"
    >
      {/* Logo Image */}
      <img
        src={logos}
        alt="Rashid Abdallah Super Cup"
        className="h-12 w-auto shrink-0 transition-transform duration-500 group-hover:rotate-2 sm:h-16"
        decoding="async"
        fetchPriority="high"
      />

      {/* Tournament Name */}
      <div className="min-w-0 leading-tight">
        <h1
          className={`truncate text-base font-extrabold tracking-wide transition-colors duration-300 sm:text-xl lg:text-2xl ${
            isScrolled ? "text-slate-900" : "text-white"
          }`}
        >
          Rashid Abdallah
        </h1>

        <p
          className={`hidden text-xs font-semibold uppercase tracking-widest transition-colors duration-300 sm:block sm:text-sm ${
            isScrolled ? "text-slate-600" : "text-slate-200"
          }`}
        >
          Super Cup
        </p>
      </div>
    </Link>
  );
};