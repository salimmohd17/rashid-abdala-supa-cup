import { Link } from "react-router-dom";
import logos from "../../../assets/images/logos.jpg";

export const Logo = ({ isScrolled }) => {
  return (
    <Link
      to="/"
      className="group flex items-center gap-3 transition-transform duration-300 hover:scale-105"
    >
      {/* Logo Image */}
      <img
        src={logos}
        alt="Rashid Abdallah Super Cup"
        className="h-16 w-auto transition-transform duration-500 group-hover:rotate-2"
      />

      {/* Tournament Name */}
      <div className="leading-tight">
        <h1
          className={`text-xl font-extrabold tracking-wide transition-colors duration-300 lg:text-2xl ${
            isScrolled ? "text-slate-900" : "text-white"
          }`}
        >
          Rashid Abdallah
        </h1>

        <p
          className={`hidden text-sm font-semibold uppercase tracking-widest transition-colors duration-300 sm:block ${
            isScrolled ? "text-slate-600" : "text-slate-200"
          }`}
        >
          Super Cup
        </p>
      </div>
    </Link>
  );
};