export const EmptyState = ({
  title = "No Data Found",
  description = "Nothing to display.",
}) => {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <h3 className="text-2xl font-bold text-slate-800">
        {title}
      </h3>

      <p className="mt-3 text-slate-500">
        {description}
      </p>
    </div>
  );
};