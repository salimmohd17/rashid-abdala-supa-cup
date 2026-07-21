import { useEffect } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";

import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { LoginButton } from "./LoginButton";

export const MobileMenu = ({
  isMenuOpen,
  handleMenuToggle,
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
        className="rounded-lg p-2 text-slate-700 transition duration-300 hover:bg-slate-100 hover:text-amber-500"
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
        className={`fixed right-0 top-0 z-50 flex h-screen w-80 flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isMenuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <Logo />

          <button
            onClick={handleMenuToggle}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <HiXMark size={28} />
          </button>

        </div>

        {/* Navigation */}

        <NavLinks
          className="flex flex-1 flex-col gap-6 p-8"
          onLinkClick={handleMenuToggle}
        />

        {/* Footer */}

        <div className="border-t p-6">

          <LoginButton />

        </div>

      </aside>
    </div>
  );
};