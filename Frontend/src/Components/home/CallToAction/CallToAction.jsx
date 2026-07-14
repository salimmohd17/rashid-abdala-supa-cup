import { NavLink } from "react-router-dom";
import { callToAction } from "../../../constants";

export const CallToAction = () => {
  const {
    title,
    description,
    primaryButton,
    secondaryButton,
  } = callToAction;

  return (
    <section className="bg-amber-500 py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">

        <h2 className="text-4xl font-bold text-white">
          {title}
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-amber-100">
          {description}
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <NavLink
            to={primaryButton.path}
            className="rounded-lg bg-white px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            {primaryButton.text}
          </NavLink>

          <NavLink
            to={secondaryButton.path}
            className="rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-amber-500"
          >
            {secondaryButton.text}
          </NavLink>

        </div>

      </div>
    </section>
  );
};


