import { NavLink } from "react-router-dom";
import {
  publicNavLinks,
  tournamentLinks,
} from "../../../constants";

const headingClass =
  "mb-5 text-xl font-semibold text-white";

const linkClass =
  "transition-colors duration-300 hover:text-amber-400";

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
              className={linkClass}
            >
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
    <div className="grid grid-cols-2 gap-12 px-6 w-80 m-x-6">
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