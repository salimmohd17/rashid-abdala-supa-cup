import { NavLink } from "react-router-dom";

export const FooterBottom = () => {
  return (
    <div className="mt-6 border-t border-slate-800 pt-8">
      <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
        <p>
          © {new Date().getFullYear()} Rashid Abdala Super Cup.
          All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <NavLink
            to="/privacy-policy"
            className="hover:text-amber-400"
          >
            Privacy Policy
          </NavLink>

          <NavLink
            to="/terms-of-service"
            className="hover:text-amber-400"
          >
            Terms of Service
          </NavLink>

          <span>
            Developed by <strong>Design Hubs</strong>
          </span>
        </div>
      </div>
    </div>
  );
};