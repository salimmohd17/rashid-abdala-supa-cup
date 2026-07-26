import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import {
  Card,
  AnimatedCard,
} from "../../Shared";

export const PartnerCard = ({
  partner,
  delay = 0,
}) => {
  return (
    <AnimatedCard delay={delay}>
      <Card
        className="
          group
          min-w-[250px]
          overflow-hidden
          p-8
          text-center
          transition-all
          duration-500
          hover:-translate-y-3
          hover:border-amber-200
          hover:shadow-2xl
        "
      >
        <a
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {/* Logo */}

          <div className="flex justify-center">

            {partner.logo ? (

              <div
                className="
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  bg-slate-50
                  shadow-md
                  transition-all
                  duration-500
                  group-hover:scale-110
                  group-hover:rotate-3
                  group-hover:shadow-xl
                "
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="
                    h-16
                    w-16
                    object-contain
                    transition-transform
                    duration-500
                    group-hover:scale-110
                  "
                />
              </div>

            ) : (

              <div
                className="
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  bg-slate-100
                  text-5xl
                  transition-all
                  duration-500
                  group-hover:scale-110
                "
              >
                🏆
              </div>

            )}

          </div>

          {/* Name */}

          <h3
            className="
              mt-7
              text-xl
              font-bold
              text-slate-900
              transition-colors
              duration-300
              group-hover:text-amber-500
            "
          >
            {partner.name}
          </h3>

          {/* Category */}

          <div className="mt-4">

            <span
              className="
                inline-flex
                rounded-full
                bg-amber-100
                px-4
                py-2
                text-xs
                font-bold
                uppercase
                tracking-[0.18em]
                text-amber-600
              "
            >
              {partner.category}
            </span>

          </div>

          {/* Visit */}

          <div
            className="
              mt-8
              flex
              items-center
              justify-center
              gap-2
              text-sm
              font-semibold
              text-slate-500
              transition-all
              duration-300
              group-hover:text-amber-500
            "
          >
            Visit Website

            <FaArrowUpRightFromSquare
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />

          </div>

        </a>
      </Card>
    </AnimatedCard>
  );
}