import { FaArrowRight } from "react-icons/fa";

import { AnimatedImage } from "../../Shared";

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
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-amber-200
        hover:shadow-2xl
      "
    >
      {/* Year */}

      <div
        className="
          bg-gradient-to-r
          from-amber-500
          to-orange-500
          py-3
          text-center
          font-bold
          tracking-wide
          text-white
        "
      >
        {year}
      </div>

      {/* Player Image */}

      <div className="mt-8 flex justify-center">

        <AnimatedImage>

          <div
            className="
              overflow-hidden
              rounded-full
              border-4
              border-amber-100
              bg-white
              p-1
              shadow-lg
              transition-all
              duration-500
              group-hover:border-amber-300
              group-hover:shadow-xl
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
                duration-500
                group-hover:scale-110
              "
            />

          </div>

        </AnimatedImage>

      </div>

      {/* Header */}

      <div className="px-6 pt-6 text-center">

        <p
          className="
            text-xs
            font-bold
            uppercase
            tracking-[0.25em]
            text-amber-500
          "
        >
          {title}
        </p>

        <h3
          className="
            mt-3
            text-2xl
            font-black
            text-slate-900
          "
        >
          {name}
        </h3>

        <p className="mt-2 text-slate-500">
          {subtitle}
        </p>

      </div>

      {/* Information */}

      <div
        className="
          flex-1
          space-y-3
          px-6
          py-8
        "
      >
        {children}
      </div>

      {/* Button */}

      <div className="px-6 pb-6">

        <button
          onClick={onViewProfile}
          className="
            inline-flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-xl
            bg-amber-500
            py-3
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-slate-900
          "
        >
          {buttonText}

          <FaArrowRight
            className="
              text-sm
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          />

        </button>

      </div>

    </article>
  );
};