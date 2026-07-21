export const SectionHeader = ({
  title,
  description,
  align = "center",
}) => {
  return (
    <div
      className={`mb-12 ${
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : ""
      }`}
    >
      <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-lg leading-8 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
};