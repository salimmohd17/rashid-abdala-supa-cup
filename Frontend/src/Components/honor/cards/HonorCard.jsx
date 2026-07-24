import { FaArrowRight } from "react-icons/fa";

export const HonorCard = ({
  image,
  year,
  title,
  name,
  subtitle,
  buttonText = "More Details",
  children,
  onViewProfile,
}) => {
  return (
    <article
      className="
        flex
        flex-col
        h-full
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      {/* Year */}

      <div className="bg-amber-500 py-3 text-center font-bold text-white">
        {year}
      </div>

      {/* Image */}

      <div className="mt-8 flex justify-center">
        <div
          className="
            overflow-hidden
            rounded-full
            border-4
            border-amber-100
            p-1
          "
        >
          <img
            src={image}
            alt={name}
            className="
              h-28
              w-28
              rounded-full
              object-cover
              transition-transform
              duration-300
              hover:scale-110
            "
          />
        </div>
      </div>

      {/* Header */}

      <div className="px-6 pt-6 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-500">
          {title}
        </p>

        <h3 className="mt-2 text-2xl font-black text-slate-800">
          {name}
        </h3>

        <p className="mt-2 text-slate-500">
          {subtitle}
        </p>
      </div>

      {/* Quick Information */}

      <div className="flex-1 px-6 py-6 space-y-3">
        {children}
      </div>

      {/* Button */}

      <div className="px-6 pb-6">
        <button
          onClick={onViewProfile}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-amber-500
            py-3
            font-semibold
            text-white
            transition
            hover:bg-amber-600
          "
        >
          {buttonText}

          <FaArrowRight className="text-sm" />
        </button>
      </div>
    </article>
  );
};