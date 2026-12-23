import { useEffect } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";

import { Logo } from "./logo";
import { NavLinks } from "./NavLinks";

export const MobileMenu = ({
  isMenuOpen,
  handleMenuToggle,
  isScrolled = false,
}) => {
  // Prevent background scrolling when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  return (
    <div className="md:hidden">
      {/* Toggle Button */}

      <button
        onClick={handleMenuToggle}
        className={`rounded-lg p-2 transition duration-300 ${
          isScrolled
            ? "text-slate-800 hover:bg-slate-100 hover:text-amber-500"
            : "text-white hover:bg-white/10 hover:text-amber-300"
        }`}
        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
      >
        {isMenuOpen ? (
          <HiXMark size={30} />
        ) : (
          <HiBars3 size={30} />
        )}
      </button>

      {/* Backdrop */}

      <div
        onClick={handleMenuToggle}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isMenuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-screen w-[min(20rem,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isMenuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Header */}

        {isMenuOpen && (
          <>
            <div className="flex items-center justify-between border-b border-slate-200 p-5 sm:p-6">
              <Logo isScrolled={true} />

              <button
                onClick={handleMenuToggle}
                aria-label="Close Menu"
                className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100"
              >
                <HiXMark size={28} />
              </button>
            </div>

            <NavLinks
              className="flex flex-1 flex-col gap-4 overflow-y-auto p-6 sm:gap-6 sm:p-8"
              onLinkClick={handleMenuToggle}
              isScrolled={true}
            />
          </>
        )}

      </aside>
    </div>
  );
};