export const TeamLogo = ({
  src,
  alt,
  size = "md",
  variant = "default",
}) => {
  const sizes = {
    sm: "h-10 w-10",
    md: "h-14 w-14",
    lg: "h-20 w-20",
  };

  const variants = {
  default:
    "rounded-full border border-slate-200 bg-white shadow-sm object-cover",

  team:
    "rounded-2xl bg-white object-contain p-2",

  fixture:
    "rounded-full border border-slate-200 bg-white object-cover",

  standings:
    "rounded-full border border-slate-200 bg-white object-contain p-1",

  player:
    "rounded-full border border-slate-200 bg-white object-contain p-1",
};

  return (
    <div className={`${sizes[size]} overflow-hidden ${variants[variant]}`}>
      <img
        src={src || "/images/logo/placeholder-logo.jpg"}
        alt={alt}
        onError={(e) => {
          e.target.src = "/images/logo/placeholder-logo.jpg";
        }}
        className="h-full w-full"
      />
    </div>
  );
};