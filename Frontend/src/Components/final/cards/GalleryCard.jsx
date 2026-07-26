import { FaSearchPlus } from "react-icons/fa";

export const GalleryCard = ({
  image,
  title,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <img
        src={image}
        alt={title}
        className="
          h-72
          w-full
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
        "
      />

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          bg-black/50
          opacity-0
          transition-all
          duration-300
          group-hover:opacity-100
        "
      >
        <div
          className="
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-white
            text-2xl
            text-slate-800
          "
        >
          <FaSearchPlus />
        </div>
      </div>
    </button>
  );
};