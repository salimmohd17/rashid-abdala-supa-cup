import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";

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

  if (!isOpen) return null;

  return (
    <div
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
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          bg-white
          rounded-3xl
          shadow-2xl
          overflow-hidden
          w-full
          ${maxWidth}
        `}
      >
        {/* Header */}

        <div className="flex items-center justify-between bg-slate-900 px-8 py-6 text-white">

          <div className="flex items-center gap-4">

            <div className="rounded-full bg-amber-500 p-3">
              {icon}
            </div>

            <div>
              <h2 className="text-3xl font-black">
                {title}
              </h2>

              {subtitle && (
                <p className="mt-1 text-slate-300">
                  {subtitle}
                </p>
              )}
            </div>

          </div>

          <button
            onClick={onClose}
            className="text-2xl transition hover:text-amber-400"
          >
            <FaTimes />
          </button>

        </div>

        {/* Body */}

        <div className="max-h-[80vh] overflow-y-auto p-8">
          {children}
        </div>

      </div>
    </div>
  );
};