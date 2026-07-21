import { motion } from "framer-motion";

export const PageHero = ({
  badge,
  title,
  description,
  backgroundImage,
  children,
  align = "center",
  height = "min-h-[500px]",
  overlay = true,
}) => {
  const alignment =
    align === "left"
      ? "items-center text-left"
      : "items-center text-center";

  return (
    <section
      className={`relative flex overflow-hidden ${height} ${alignment}`}
    >
      {/* Background */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />

      {/* Overlay */}

      {overlay && (
        <>
          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/60 to-black" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_40%)]" />
        </>
      )}

      {/* Content */}

      <motion.div
        initial={{
          opacity: 0,
          y: 35,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className={`relative z-10 mx-auto max-w-7xl px-6 py-32 ${
          align === "left"
            ? ""
            : "text-center"
        }`}
      >
        {badge && (
          <span className="inline-block rounded-full bg-amber-500/20 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-amber-300">
            {badge}
          </span>
        )}

        <h1 className="mt-6 text-4xl font-black text-white md:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {description}
          </p>
        )}

        {children && (
          <div className="mt-10">
            {children}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default PageHero;