import {
  AnimatedCard,
  AnimatedCounter,
  Card,
  IconCircle,
} from "../../Shared";

export const StatCard = ({
  icon,
  value,
  suffix = "",
  label,
  delay = 0,
}) => {
  const Icon = icon;

  return (
    <AnimatedCard delay={delay}>
      <Card
        className="
          group
          p-8
          text-center
          transition-all
          duration-300
          hover:border-amber-200
          hover:shadow-2xl
        "
      >
        <IconCircle
          className="
            mx-auto
            transition-transform
            duration-300
            group-hover:scale-110
            group-hover:rotate-6
          "
        >
          <Icon />
        </IconCircle>

        <h3 className="mt-6 text-5xl font-black text-slate-900">
          <AnimatedCounter
            end={value}
            suffix={suffix}
          />
        </h3>

        <p
          className="
            mt-3
            text-sm
            font-semibold
            uppercase
            tracking-[0.18em]
            text-slate-500
          "
        >
          {label}
        </p>
      </Card>
    </AnimatedCard>
  );
};