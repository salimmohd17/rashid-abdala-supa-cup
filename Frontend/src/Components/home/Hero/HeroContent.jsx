import { heroContent } from "../../../constants";
import { HeroButtons } from ".";

export const HeroContent = () => {
  return (
    <div className="space-y-6">
      <span className="inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-600">
        {heroContent.badge}
      </span>

      <div className="space-y-3">
        <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
          {heroContent.title}
        </h1>

        <h2 className="text-xl font-semibold text-amber-500 md:text-2xl">
          {heroContent.subtitle}
        </h2>
      </div>

      <p className="max-w-xl text-lg leading-8 text-slate-600">
        {heroContent.description}
      </p>

      <HeroButtons />
    </div>
  );
};