import {
  AnimatedHeading,
} from "./AnimatedHeading";

export const SectionHeader = ({
  badge,
  title,
  subtitle,
  description,
  dark = false,
  align = "center",
}) => {
  return (
    <AnimatedHeading>
      <div
        className={`mb-14 ${
          align === "center"
            ? "mx-auto max-w-3xl text-center"
            : "max-w-3xl"
        }`}
      >

        {badge && (
          <span
            className={`
              inline-flex
              items-center
              rounded-full
              px-5
              py-2
              text-xs
              font-bold
              uppercase
              tracking-[0.2em]
              ${
                dark
                  ? "bg-amber-500/20 text-amber-400"
                  : "bg-amber-100 text-amber-600"
              }
            `}
          >
            {badge}
          </span>
        )}

        <h2
          className={`
            mt-6
            text-4xl
            font-black
            leading-tight
            tracking-tight
            md:text-5xl
            ${
              dark
                ? "text-white"
                : "text-slate-900"
            }
          `}
        >
          {title}

          {subtitle && (
            <span className="mt-2 block text-amber-500">
              {subtitle}
            </span>
          )}
        </h2>

        {description && (
          <p
            className={`
              mx-auto
              mt-6
              max-w-2xl
              text-lg
              leading-8
              ${
                dark
                  ? "text-slate-300"
                  : "text-slate-600"
              }
            `}
          >
            {description}
          </p>
        )}

      </div>
    </AnimatedHeading>
  );
};