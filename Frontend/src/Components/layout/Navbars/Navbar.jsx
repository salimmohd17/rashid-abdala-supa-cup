import { useState } from "react";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <NavLinks className="flex items-center gap-8" />
        </div>

        {/* Mobile Navigation */}
        <MobileMenu
          isMenuOpen={isMenuOpen}
          handleMenuToggle={handleMenuToggle}
        />
      </div>
    </nav>
  );
};