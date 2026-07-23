import { Card, IconCircle } from "../../Shared";

export const LegacyCard = ({
  icon,
  title,
  description,
}) => {
  return (
    <Card
      className="
        h-full
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <IconCircle>
        {icon}
      </IconCircle>

      <h3
        className="
          mt-6
          text-2xl
          font-bold
          text-slate-900
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-5
          leading-8
          text-slate-600
        "
      >
        {description}
      </p>
    </Card>
  );
};