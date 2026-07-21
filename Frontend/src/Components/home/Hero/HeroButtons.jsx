import { NavLink } from "react-router-dom";
import { FaArrowRight, FaPlay } from "react-icons/fa6";
import { heroContent } from "../../../constants";

export const HeroButtons = () => {
  const { primaryButton, secondaryButton } = heroContent;

  return (
    <div className="flex flex-wrap items-center gap-5">
      {/* Primary Button */}
      <NavLink
        to={primaryButton.path}
        className="group inline-flex items-center gap-3 rounded-xl bg-amber-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-amber-500/30 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-600 hover:shadow-xl hover:shadow-amber-500/40"
      >
        {primaryButton.text}

        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </NavLink>

      {/* Secondary Button */}
      <NavLink
        to={secondaryButton.path}
        className="group inline-flex items-center gap-3 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-500 hover:text-white"
      >
        <FaPlay className="text-sm transition-transform duration-300 group-hover:scale-110" />

        {secondaryButton.text}
      </NavLink>
    </div>
  );
};