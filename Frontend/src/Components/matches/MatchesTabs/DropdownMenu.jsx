import { NavLink } from "react-router-dom";
import {
  AnimatePresence,
  motion,
} from "framer-motion";

export const DropdownMenu = ({
  isOpen,
  tabs,
  onClose,
  basePath = "/matches",
}) => {
  return (
    <AnimatePresence>

      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: -10,
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -10,
            scale: 0.98,
          }}
          transition={{
            duration: 0.2,
          }}
          className="
            absolute
            right-0
            top-14
            z-50
            w-60
            overflow-hidden
            rounded-xl
            border
            border-slate-200
            bg-white
            shadow-xl
          "
        >

          {tabs.map((tab) => (
            <NavLink
              key={tab.id}
              to={`${basePath}/${tab.value}`}
              onClick={onClose}
              className={({ isActive }) =>
                `
                  block
                  border-l-4
                  px-5
                  py-3
                  text-sm
                  font-medium
                  transition
                  ${
                    isActive
                      ? "border-amber-500 bg-amber-50 text-amber-600"
                      : "border-transparent text-slate-700 hover:bg-amber-50 hover:text-amber-600"
                  }
                `
              }
            >
              {tab.name}
            </NavLink>
          ))}

        </motion.div>
      )}

    </AnimatePresence>
  );
};