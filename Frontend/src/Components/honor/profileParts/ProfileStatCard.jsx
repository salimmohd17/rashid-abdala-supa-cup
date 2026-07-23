export const ProfileStatCard = ({
  icon,
  value,
  label,
  color = "text-amber-500",
}) => {

  return (

    <div
      className="
        bg-slate-50
        rounded-2xl
        p-6
        text-center
      "
    >

      <div
        className={`
          text-3xl
          mb-3
          ${color}
        `}
      >
        {icon}
      </div>



      <h3 className="
        text-3xl
        font-black
      ">
        {value || "-"}
      </h3>



      <p className="text-slate-500 mt-2">
        {label}
      </p>


    </div>

  );

};