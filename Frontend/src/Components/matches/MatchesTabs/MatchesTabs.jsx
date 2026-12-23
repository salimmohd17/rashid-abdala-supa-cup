import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { motion } from "framer-motion";

import { matchesTabs } from "../../../data/matches";

import {
  TabLinks,
  DropdownMenu,
} from ".";

export const MatchesTabs = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const mobileTabs = matchesTabs.slice(0, 2);
  const tabletTabs = matchesTabs.slice(0, 4);

  const mobileMenuTabs = matchesTabs.slice(2);
  const tabletMenuTabs = matchesTabs.slice(4);

  return (
    <nav className="sticky top-20 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">

      <div
        ref={menuRef}
        className="mx-auto max-w-7xl px-6"
      >

        {/* Desktop */}

        <div className="hidden items-center lg:flex">

          <TabLinks tabs={matchesTabs} />

        </div>

        {/* Tablet */}

        <div className="relative hidden items-center justify-between py-3 md:flex lg:hidden">

          <div className="flex">

            <TabLinks tabs={tabletTabs} />

          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-100"
          >

            <motion.div
              animate={{
                rotate: isOpen ? 180 : 0,
              }}
              transition={{
                duration: 0.25,
              }}
            >
              {isOpen ? (
                <FaTimes className="text-lg" />
              ) : (
                <FaBars className="text-lg" />
              )}
            </motion.div>

            <span className="text-sm font-medium">
              More
            </span>

          </button>

          <DropdownMenu
            isOpen={isOpen}
            tabs={tabletMenuTabs}
            onClose={() => setIsOpen(false)}
          />

        </div>

        {/* Mobile */}

        <div className="relative flex items-center justify-between py-3 md:hidden">

          <div className="flex">

            <TabLinks tabs={mobileTabs} />

          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-100"
          >

            <motion.div
              animate={{
                rotate: isOpen ? 180 : 0,
              }}
              transition={{
                duration: 0.25,
              }}
            >
              {isOpen ? (
                <FaTimes className="text-lg" />
              ) : (
                <FaBars className="text-lg" />
              )}
            </motion.div>

            <span className="text-sm font-medium">
              More
            </span>

          </button>

          <DropdownMenu
            isOpen={isOpen}
            tabs={mobileMenuTabs}
            onClose={() => setIsOpen(false)}
          />

        </div>

      </div>

    </nav>
  );
};