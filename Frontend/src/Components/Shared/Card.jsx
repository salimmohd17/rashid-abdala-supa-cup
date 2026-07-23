import { forwardRef } from "react";

export const Card = forwardRef(
  ({ children, className = "" }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          rounded-3xl
          border
          border-slate-200
          bg-white
          shadow-lg
          ${className}
        `}
      >
        {children}
      </div>
    );
  }
);