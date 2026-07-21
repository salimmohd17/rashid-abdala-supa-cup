import { NavLink } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

import {
  publicNavLinks,
  tournamentLinks,
} from "../../../constants";

const headingClass =
  "mb-5 text-lg font-bold text-white";

const FooterLinkGroup = ({ title, links }) => {
  return (
    <div>
      <h3 className={headingClass}>
        {title}
      </h3>

      <ul className="space-y-3">
        {links.map(({ id, name, path }) => (
          <li key={id}>
            <NavLink
              to={path}
              className={({ isActive }) =>
                `group inline-flex items-center gap-2 transition-colors duration-300 ${
                  isActive
                    ? "text-amber-400"
                    : "text-slate-300 hover:text-amber-400"
                }`
              }
            >
              <FaChevronRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />

              {name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const FooterLinks = () => {
  return (
    <div className="grid grid-cols-2 gap-10">
      <FooterLinkGroup
        title="Quick Links"
        links={publicNavLinks}
      />

      <FooterLinkGroup
        title="Tournament"
        links={tournamentLinks}
      />
    </div>
  );
};