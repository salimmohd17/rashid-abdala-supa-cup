import { NavLink } from "react-router-dom";

export const FooterBottom = () => {
  return (
    <div className="mt-10 border-t border-slate-800 pt-8">
      <div className="flex flex-col items-center justify-between gap-5 text-center text-sm text-slate-400 md:flex-row md:text-left">
        {/* Copyright */}

        <p>
          © {new Date().getFullYear()} Rashid Abdalla Super Cup.
          All rights reserved.
        </p>

        {/* Bottom Links */}

        <div className="flex flex-wrap items-center justify-center gap-6">
          <NavLink
            to="/privacy-policy"
            className="transition-colors duration-300 hover:text-amber-400"
          >
            Privacy Policy
          </NavLink>

          <NavLink
            to="/terms-of-service"
            className="transition-colors duration-300 hover:text-amber-400"
          >
            Terms of Service
          </NavLink>

          <span>
            Developed by{" "}
            <span className="font-semibold text-amber-400">
              Design Hubs
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};