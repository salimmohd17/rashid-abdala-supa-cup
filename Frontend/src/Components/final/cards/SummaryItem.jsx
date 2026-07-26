export const SummaryItem = ({
  label,
  value,
}) => {
  return (
    <div>

      <p className="text-sm uppercase tracking-widest text-slate-400">
        {label}
      </p>

      <h4 className="mt-2 text-2xl font-bold text-white">
        {value}
      </h4>

    </div>
  );
};