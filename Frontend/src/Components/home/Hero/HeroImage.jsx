import heroImage from "../../../assets/images/rashid.jpg";

export const HeroImage = () => {
  return (
    <div className="flex justify-center lg:justify-end">
      <div className="overflow-hidden rounded-3xl shadow-2xl">
        <img
          src={heroImage}
          alt="Rashid Abdala Super Cup"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};