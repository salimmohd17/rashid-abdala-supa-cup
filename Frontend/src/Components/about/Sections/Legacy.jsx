import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import {
  AnimatedSection,
  Button,
  SectionHeader,
} from "../../Shared";

import { legacy } from "../../../data/about";
import { LegacyCard } from "../Cards/LegacyCard";

export const Legacy = () => {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto max-w-7xl px-6">

        <AnimatedSection>

          <SectionHeader
            badge="Our Legacy"
            title="Creating Impact"
            subtitle="Beyond Football"
            description="The Rashid Abdalla Super Cup is more than a football tournament. It empowers young people, strengthens communities and creates opportunities through sport."
          />

          {/* Legacy Cards */}

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {legacy.map((item, index) => (
              <LegacyCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={index * 0.08}
              />
            ))}

          </div>

          {/* Bottom CTA */}

          <div className="mx-auto mt-24 max-w-3xl text-center">

            <h3 className="text-3xl font-bold text-slate-900">
              Celebrating Our Champions
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Every tournament tells a story of determination, teamwork and
              unforgettable moments. Explore the champions, award winners and
              remarkable achievements from previous editions of the Rashid
              Abdalla Super Cup.
            </p>

            <div className="mt-10">

              <Button
                to="/honors"
                className="inline-flex items-center gap-3 hover:scale-105"
              >
                View Tournament Honors

                <FaArrowRight />

              </Button>

            </div>

          </div>

        </AnimatedSection>

      </div>
    </section>
  );
};