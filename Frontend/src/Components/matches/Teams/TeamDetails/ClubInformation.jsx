import {
  FaUserTie,
  FaUser,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaPalette,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
  FaBuilding,
} from "react-icons/fa";

export const ClubInformation = ({ team }) => {
  const information = [
    {
      label: "Coach",
      value: team.coach,
      icon: FaUserTie,
    },
    {
      label: "Captain",
      value: team.captain,
      icon: FaUser,
    },
    {
      label: "Founded",
      value: team.founded,
      icon: FaCalendarAlt,
    },
    {
      label: "Location",
      value: team.location,
      icon: FaMapMarkerAlt,
    },
    {
      label: "Home Ground",
      value: team.homeGround,
      icon: FaBuilding,
    },
    {
      label: "Stadium Capacity",
      value: team.stadiumCapacity.toLocaleString(),
      icon: FaUsers,
    },
    {
      label: "Established By",
      value: team.establishedBy,
      icon: FaUsers,
    },
    {
      label: "Phone",
      value: team.phone,
      icon: FaPhoneAlt,
    },
    {
      label: "Email",
      value: team.email,
      icon: FaEnvelope,
    },
    {
      label: "Website",
      value: team.website,
      icon: FaGlobe,
    },
  ];

  return (
    <section className="mt-12">

      <h2 className="mb-6 text-2xl font-bold text-slate-900">
        Club Information
      </h2>

      <div
        className="
          rounded-3xl
          border
          border-slate-200
          bg-white
          shadow-sm
          overflow-hidden
        "
      >

        <div className="grid md:grid-cols-2">

          {information.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="
                  flex
                  items-center
                  gap-4
                  border-b
                  border-r
                  border-slate-100
                  p-6
                  last:border-r-0
                "
              >

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-amber-100
                    text-xl
                    text-amber-600
                  "
                >
                  <Icon />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    {item.label}
                  </p>

                  <h4 className="mt-1 font-semibold text-slate-900">
                    {item.value}
                  </h4>
                </div>

              </div>
            );
          })}

          {/* Club Colours */}

          <div
            className="
              flex
              items-center
              gap-4
              p-6
            "
          >

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                bg-amber-100
                text-xl
                text-amber-600
              "
            >
              <FaPalette />
            </div>

            <div>

              <p className="text-sm text-slate-500">
                Club Colours
              </p>

              <div className="mt-2 flex gap-2">

                {team.colors.map((color) => (
                  <span
                    key={color}
                    className="
                      rounded-full
                      bg-slate-100
                      px-3
                      py-1
                      text-sm
                      font-medium
                      text-slate-700
                    "
                  >
                    {color}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};