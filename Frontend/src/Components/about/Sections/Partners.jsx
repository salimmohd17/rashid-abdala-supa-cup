import {
  AnimatedSection,
  SectionHeader,
} from "../../Shared";

import { partners } from "../../../data/about";
import { PartnerCard } from "../cards/PartnerCard";

export const Partners = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#f59e0b12,transparent_45%)]" />

      <div className="container relative mx-auto max-w-7xl px-6">

        <AnimatedSection>

          <SectionHeader
            badge="Partners & Sponsors"
            title="Proudly Supported"
            subtitle="By"
            description="The Rashid Abdalla Super Cup is proudly supported by organizations, companies and community partners who share our vision of developing football talent and empowering young people through sport."
          />

        </AnimatedSection>

        <AnimatedSection delay={0.2}>

          <p className="mx-auto mb-12 max-w-3xl text-center leading-8 text-slate-600">
            Together with our partners we continue creating opportunities for
            youth, strengthening local football and building lasting community
            impact across every tournament edition.
          </p>

        </AnimatedSection>

        <AnimatedSection delay={0.3}>

          <div className="relative overflow-hidden">

            {/* Fade Left */}

            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-28 bg-gradient-to-r from-white to-transparent" />

            {/* Fade Right */}

            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-28 bg-gradient-to-l from-white to-transparent" />

            <div
              className="
                flex
                w-max
                gap-8
                animate-marquee
                hover:[animation-play-state:paused]
              "
            >
              {[...partners, ...partners].map((partner, index) => (
                <PartnerCard
                  key={`${partner.id}-${index}`}
                  partner={partner}
                />
              ))}
            </div>

          </div>

        </AnimatedSection>

      </div>

    </section>
  );
};