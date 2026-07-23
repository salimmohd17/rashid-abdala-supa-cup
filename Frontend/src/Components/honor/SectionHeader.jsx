export const SectionHeader = ({
  badge,
  title,
  description,
  badgeColor = "text-amber-500",
}) => {
  return (
    <div className="text-center mb-14">
      <span
        className={`uppercase font-bold tracking-widest ${badgeColor}`}
      >
        {badge}
      </span>

      <h2 className="mt-3 text-4xl font-black text-slate-800">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-3xl text-slate-500 leading-7">
          {description}
        </p>
      )}
    </div>
  );
};