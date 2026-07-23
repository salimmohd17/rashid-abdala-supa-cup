import { SectionHeader } from "../../Shared";
import { partners } from "../Data/partners";
import { PartnerCard } from "../cards/PartnerCard";

export const Partners = () => {
  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-6">

        <SectionHeader
          badge="Partners & Sponsors"
          title="Proudly Supported"
          subtitle="By"
          description="The Rashid Abdalla Super Cup is proudly supported by organizations, companies and community partners who share our vision of developing football talent and empowering young people through sport."
        />

        <div className="relative mt-16 overflow-hidden">

          <div className="flex w-max gap-8 animate-marquee">

            {[...partners, ...partners].map((partner, index) => (

              <PartnerCard
                key={`${partner.id}-${index}`}
                partner={partner}
              />

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};