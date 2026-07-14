import { NavLink } from "react-router-dom";
import { heroContent } from "../../../constants";

export const HeroButtons = () => {
  const { primaryButton, secondaryButton } = heroContent;
  const buttonClass =
  "inline-flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition-all duration-300";

  return (
    <div className="flex flex-wrap gap-4">
      <NavLink
        to={primaryButton.path}
        className={`${buttonClass} bg-amber-400 text-white hover:bg-amber-500`}
      >
        {primaryButton.text}
      </NavLink>

      <NavLink
        to={secondaryButton.path}
        className={`${buttonClass} border border-amber-400 bg-white text-amber-500 hover:bg-amber-400 hover:text-white`}
      >
        {secondaryButton.text}
      </NavLink>
    </div>
  );
};