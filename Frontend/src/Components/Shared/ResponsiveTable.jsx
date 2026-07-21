export const ResponsiveTable = ({ children }) => {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow">
      <table className="min-w-full">
        {children}
      </table>
    </div>
  );
};