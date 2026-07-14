export const StatCard = ({ stat }) => {
  const { icon: Icon, value, label } = stat;

  return (
    <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="mb-4 flex justify-center">
  <Icon className="text-4xl text-amber-500" />
</div>

      <h3 className="text-3xl font-bold text-slate-900">{value}</h3>

      <p className="mt-2 text-gray-500">{label}</p>
    </div>
  );
};