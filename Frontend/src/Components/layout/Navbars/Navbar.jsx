import { useEffect, useState } from "react";

import { Logo } from "./logo";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { ProgressBar } from "./ProgressBar";
import { BackToTop } from "./BackToTop";
import { LoginButton } from "./LoginButton";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <ProgressBar />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          <Logo isScrolled={isScrolled} />

          {/* Desktop */}

          <div className="hidden items-center gap-10 md:flex">
            <NavLinks
              className="flex items-center gap-8"
              isScrolled={isScrolled}
            />

            <LoginButton isScrolled={isScrolled} />
          </div>

          {/* Mobile */}

          <MobileMenu
            isMenuOpen={isMenuOpen}
            handleMenuToggle={handleMenuToggle}
          />
        </div>
      </nav>

      <BackToTop />
    </>
  );
};