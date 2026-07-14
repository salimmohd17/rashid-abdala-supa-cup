import { NavLink } from "react-router-dom";
import { publicNavLinks } from "../../../constants";

export const NavLinks = ({ className = "" }) => {
  return (
    <ul className={className}>
      {publicNavLinks.map(({ id, name, path }) => (
        <li key={id}>
          <NavLink
            to={path}
            className={({ isActive }) =>
              [
                "transition-colors duration-300",
                isActive
                  ? "font-semibold text-blue-600"
                  : "text-gray-700 hover:text-blue-600",
              ].join(" ")
            }
          >
            {name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};