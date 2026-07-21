import { NavLink } from "react-router-dom";
import { publicNavLinks } from "../../../constants";

export const NavLinks = ({
  className = "",
  onLinkClick,
  isScrolled,
}) => {
  return (
    <nav className={className}>
      {publicNavLinks.map((link) => (
        <NavLink
          key={link.id}
          to={link.path}
          onClick={onLinkClick}
        >
          {({ isActive }) => (
            <div
              className={`group flex flex-col items-center px-2 py-2 transition-all duration-300 ${
                isActive
                  ? "text-amber-500"
                  : isScrolled
                  ? "text-slate-700 hover:text-amber-500"
                  : "text-white hover:text-amber-300"
              }`}
            >
              <span className="text-[15px] font-semibold tracking-wide">
                {link.name}
              </span>

              <span
                className={`mt-1 h-[3px] rounded-full bg-amber-500 transition-all duration-300 ${
                  isActive
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </div>
          )}
        </NavLink>
      ))}
    </nav>
  );
};