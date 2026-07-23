import { FaArrowRight } from "react-icons/fa";

export const HonorCard = ({
  image,
  year,
  title,
  name,
  subtitle,
  buttonText = "View Details",
  children,
  onClick,
}) => {
  return (
    <article
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-lg
        border
        border-slate-100
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
    >

      {/* Year Badge */}

      <div className="bg-amber-500 py-3 text-center text-white font-bold">
        {year}
      </div>


      {/* Profile Image */}

      <div className="flex justify-center mt-8">

        <div className="rounded-full border-4 border-amber-100 p-1">

          <img
            src={image}
            alt={name}
            className="
              w-28
              h-28
              rounded-full
              object-cover
            "
          />

        </div>

      </div>


      {/* Header */}

      <div className="text-center px-6 mt-6">

        <p className="text-sm uppercase tracking-widest font-bold text-amber-500">
          {title}
        </p>


        <h3 className="mt-2 text-2xl font-black text-slate-800">
          {name}
        </h3>


        <p className="mt-2 text-slate-500">
          {subtitle}
        </p>

      </div>


      {/* Content */}

      <div className="px-6 py-6">
        {children}
      </div>


      {/* Action */}

      <div className="px-6 pb-6">

        <button
          onClick={onClick}
          className="
            w-full
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-amber-500
            py-3
            text-white
            font-semibold
            hover:bg-amber-600
            transition
          "
        >
          {buttonText}

          <FaArrowRight />

        </button>

      </div>

    </article>
  );
};