export const ProfileInfoCard = ({
  icon,
  title,
  value,
}) => {

  return (

    <div
      className="
        flex
        items-center
        gap-4
        border
        rounded-2xl
        p-5
      "
    >

      <div className="
        text-3xl
        text-amber-500
      ">
        {icon}
      </div>


      <div>

        <p className="text-sm text-slate-500">
          {title}
        </p>


        <h3 className="font-bold text-lg">
          {value || "-"}
        </h3>

      </div>


    </div>

  );

};