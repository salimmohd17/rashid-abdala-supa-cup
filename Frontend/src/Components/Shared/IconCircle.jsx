export const IconCircle = ({
  children,
  size = "md",
  bgColor = "bg-amber-100",
  iconColor = "text-amber-500",
  className = "",
}) => {
  const sizes = {
    sm: "w-10 h-10 text-lg",
    md: "w-14 h-14 text-2xl",
    lg: "w-16 h-16 text-3xl",
    xl: "w-20 h-20 text-4xl",
  };

  return (
    <div
      className={`
        ${sizes[size]}
        ${bgColor}
        ${iconColor}
        rounded-full
        flex
        items-center
        justify-center
        shrink-0
        ${className}
      `}
    >
      {children}
    </div>
  );
};