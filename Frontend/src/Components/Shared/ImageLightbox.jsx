import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const ImageModal = ({
  image,
  images = [],
  currentIndex = 0,
  isOpen,
  onClose,
  onPrevious,
  onNext,
}) => {
  if (!isOpen || !image) return null;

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
        bg-black/90
        backdrop-blur-sm
        p-4
      "
    >
      {/* Close Button */}

      <button
        onClick={onClose}
        className="
          absolute
          top-6
          right-6
          w-12
          h-12
          rounded-full
          bg-white/15
          text-white
          flex
          items-center
          justify-center
          hover:bg-red-500
          transition
        "
      >
        <FaTimes />
      </button>

      {/* Previous */}

      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrevious?.();
          }}
          className="
            absolute
            left-6
            top-1/2
            -translate-y-1/2
            w-14
            h-14
            rounded-full
            bg-white/15
            text-white
            flex
            items-center
            justify-center
            hover:bg-amber-500
            transition
          "
        >
          <FaChevronLeft />
        </button>
      )}

      {/* Image */}

      <div
        onClick={(e) => e.stopPropagation()}
        className="
          max-w-6xl
          max-h-[90vh]
          rounded-3xl
          overflow-hidden
          shadow-2xl
        "
      >
        <img
          src={image}
          alt="Gallery"
          className="
            max-w-full
            max-h-[90vh]
            object-contain
          "
        />
      </div>

      {/* Next */}

      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext?.();
          }}
          className="
            absolute
            right-6
            top-1/2
            -translate-y-1/2
            w-14
            h-14
            rounded-full
            bg-white/15
            text-white
            flex
            items-center
            justify-center
            hover:bg-amber-500
            transition
          "
        >
          <FaChevronRight />
        </button>
      )}

      {/* Counter */}

      {images.length > 1 && (
        <div
          className="
            absolute
            bottom-6
            left-1/2
            -translate-x-1/2
            bg-black/60
            text-white
            px-5
            py-2
            rounded-full
            font-semibold
          "
        >
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
};

export default ImageModal;