import { useEffect, useRef, useState } from "react";

import { Card, IconCircle } from "../../Shared";

export const StatCard = ({
  icon,
  value,
  suffix = "",
  label,
}) => {
  const [count, setCount] = useState(0);

  const cardRef = useRef(null);

  const animated = useRef(false);

  const Icon = icon;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;

        animated.current = true;

        let current = 0;

        const duration = 2000;

        const step = value / (duration / 16);

        const timer = setInterval(() => {
          current += step;

          if (current >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, 16);

        observer.unobserve(entry.target);
      },
      {
        threshold: 0.25,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <Card
      ref={cardRef}
      className="
        p-8
        text-center
        transition-all
        duration-300
        hover:-translate-y-2
      "
    >
      <IconCircle>
        <Icon />
      </IconCircle>

      <h3 className="mt-6 text-5xl font-black text-slate-900">
        {count}
        {suffix}
      </h3>

      <p className="mt-3 font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
    </Card>
  );
};