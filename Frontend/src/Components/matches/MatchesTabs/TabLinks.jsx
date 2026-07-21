import { NavLink } from "react-router-dom";

export const TabLinks = ({
  tabs,
  basePath = "/matches",
  className = "",
}) => {
  return (
    <>
      {tabs.map((tab) => (
        <NavLink
          key={tab.id}
          to={`${basePath}/${tab.value}`}
          className={({ isActive }) =>
            `
              border-b-2
              px-4
              py-3
              text-sm
              font-medium
              transition-all
              duration-300
              ${
                isActive
                  ? "border-amber-500 bg-amber-50 text-amber-600"
                  : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }
              ${className}
            `
          }
        >
          {tab.name}
        </NavLink>
      ))}
    </>
  );
};