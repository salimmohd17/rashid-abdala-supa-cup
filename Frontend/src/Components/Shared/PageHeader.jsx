export const PageHeader = ({
  title,
  description,
}) => {
  return (
    <div className="mb-12">
      <h1 className="text-4xl font-bold text-slate-900">
        {title}
      </h1>

      {description && (
        <p className="mt-3 max-w-3xl text-lg text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
};