import { Card } from "../../Shared";

export const PartnerCard = ({ partner }) => {
  return (
    <Card
      className="
        min-w-[240px]
        p-8
        text-center
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <a
        href={partner.website}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {/* Logo */}

        <div className="flex justify-center">

          {partner.logo ? (

            <img
              src={partner.logo}
              alt={partner.name}
              className="
                h-20
                w-20
                rounded-full
                object-contain
              "
            />

          ) : (

            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-slate-100
                text-4xl
              "
            >
              🏆
            </div>

          )}

        </div>

        {/* Name */}

        <h3
          className="
            mt-6
            text-lg
            font-bold
            text-slate-900
          "
        >
          {partner.name}
        </h3>

        {/* Category */}

        <p
          className="
            mt-2
            text-sm
            font-medium
            text-slate-500
          "
        >
          {partner.category}
        </p>
      </a>
    </Card>
  );
};