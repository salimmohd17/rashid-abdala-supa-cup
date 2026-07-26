import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";

export const Modal = ({
  isOpen,
  onClose,
  icon,
  title,
  subtitle,
  children,
  maxWidth = "max-w-5xl",
}) => {
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>

      {isOpen && (

        <motion.div
          onClick={onClose}
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/70
            backdrop-blur-sm
            p-5
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >

          <motion.div
            onClick={(e) => e.stopPropagation()}
            className={`
              w-full
              overflow-hidden
              rounded-3xl
              bg-white
              shadow-2xl
              ${maxWidth}
            `}
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 40,
              scale: 0.94,
            }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 22,
            }}
          >

            {/* Header */}

            <div className="flex items-center justify-between bg-slate-900 px-8 py-6 text-white">

              <div className="flex items-center gap-4">

                <motion.div
                  className="rounded-full bg-amber-500 p-3"
                  initial={{
                    rotate: -180,
                    scale: 0,
                  }}
                  animate={{
                    rotate: 0,
                    scale: 1,
                  }}
                  transition={{
                    delay: 0.15,
                    type: "spring",
                    stiffness: 250,
                  }}
                >
                  {icon}
                </motion.div>

                <div>

                  <motion.h2
                    className="text-3xl font-black"
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: 0.2,
                    }}
                  >
                    {title}
                  </motion.h2>

                  {subtitle && (

                    <motion.p
                      className="mt-1 text-slate-300"
                      initial={{
                        opacity: 0,
                        x: -20,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: 0.3,
                      }}
                    >
                      {subtitle}
                    </motion.p>

                  )}

                </div>

              </div>

              <motion.button
                whileHover={{
                  rotate: 90,
                  scale: 1.15,
                }}
                whileTap={{
                  scale: 0.9,
                }}
                onClick={onClose}
                className="text-2xl transition hover:text-amber-400"
              >
                <FaTimes />
              </motion.button>

            </div>

            {/* Body */}

            <motion.div
              className="max-h-[80vh] overflow-y-auto p-8"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.35,
              }}
            >
              {children}
            </motion.div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
};