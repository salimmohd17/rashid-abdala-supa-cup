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
        border
        border-slate-200
        bg-white
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >

      {/* Image */}

      <img
        src={image}
        alt={title}
        className="
          h-72
          w-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
        "
      />

      {/* Dark Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/80
          via-black/30
          to-transparent
          opacity-70
          transition
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Search Icon */}

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          opacity-0
          transition-all
          duration-500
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
            shadow-xl
            transition-transform
            duration-500
            group-hover:scale-110
          "
        >

          <FaSearchPlus />

        </div>

      </div>

      {/* Caption */}

      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          p-5
          text-left
          text-white
        "
      >

        <h3
          className="
            text-lg
            font-bold
            drop-shadow-lg
          "
        >
          {title}
        </h3>

      </div>

    </button>

  );

};