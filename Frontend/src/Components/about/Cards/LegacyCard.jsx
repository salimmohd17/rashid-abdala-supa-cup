import {
  AnimatedCard,
  Card,
  IconCircle,
} from "../../Shared";

export const LegacyCard = ({
  icon,
  title,
  description,
  delay = 0,
}) => {
  const Icon = icon;

  return (
    <AnimatedCard delay={delay}>
      <Card
        className="
          group
          flex
          h-full
          flex-col
          p-8
          transition-all
          duration-300
          hover:border-amber-200
          hover:shadow-2xl
        "
      >
        <IconCircle
          className="
            transition-transform
            duration-300
            group-hover:scale-110
            group-hover:rotate-6
          "
        >
          <Icon />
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
            flex-1
            leading-8
            text-slate-600
          "
        >
          {description}
        </p>
      </Card>
    </AnimatedCard>
  );
};