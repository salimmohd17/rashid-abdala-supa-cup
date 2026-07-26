import {
  AnimatedHeading,
  AnimatedSection,
} from "../Shared";

export const SectionHeader = ({
  badge,
  title,
  description,
  badgeColor = "text-amber-500",
}) => {
  return (
    <AnimatedSection>

      <div
        className="
          mx-auto
          mb-16
          max-w-4xl
          text-center
        "
      >

        {/* Badge */}

        <span
          className={`
            inline-flex
            items-center
            rounded-full
            border
            border-current/20
            bg-white
            px-5
            py-2
            text-sm
            font-bold
            uppercase
            tracking-[0.25em]
            shadow-sm
            ${badgeColor}
          `}
        >
          {badge}
        </span>

        {/* Title */}

        <AnimatedHeading>

          <h2
            className="
              mt-6
              text-4xl
              font-black
              leading-tight
              text-slate-900
              md:text-5xl
            "
          >
            {title}
          </h2>

        </AnimatedHeading>

        {/* Divider */}

        <div
          className="
            mx-auto
            mt-6
            h-1
            w-24
            rounded-full
            bg-amber-500
          "
        />

        {/* Description */}

        {description && (

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-lg
              leading-8
              text-slate-600
            "
          >
            {description}
          </p>

        )}

      </div>

    </AnimatedSection>
  );
};