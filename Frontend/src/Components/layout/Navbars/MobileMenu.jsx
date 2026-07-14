import { HiBars3, HiXMark } from "react-icons/hi2";
import { NavLinks } from "./NavLinks";

export const MobileMenu = ({
  isMenuOpen,
  handleMenuToggle,
}) => {
  return (
    <div className="md:hidden">
      {/* Toggle Button */}
      <button
        onClick={handleMenuToggle}
        className="rounded-md p-2 text-gray-700 transition-colors duration-300 hover:bg-gray-100 hover:text-blue-600"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMenuOpen ? (
          <HiXMark size={28} />
        ) : (
          <HiBars3 size={28} />
        )}
      </button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="absolute left-0 top-20 w-full border-t border-gray-200 bg-white shadow-lg">
          <NavLinks className="flex flex-col gap-6 p-6" />
        </div>
      )}
    </div>
  );
};