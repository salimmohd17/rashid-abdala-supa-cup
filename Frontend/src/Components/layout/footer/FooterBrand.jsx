import logos from "../../../assets/images/logos.jpg";

export const FooterBrand = () => {
  return (
    <div>
      <img
        src={logos}
        alt="Rashid Abdala Super Cup"
        className="mb-4 h-20 w-28 object-cover"
      />

      <h2 className="text-2xl font-bold text-white">
        Rashid Abdala
      </h2>

      <h3 className="mb-4 text-4xl font-bold text-amber-400">
        Super Cup
      </h3>

      <p className="leading-7 text-gray-400">
        Sisemi kitu!!
      </p>

      <p className="mt-4 leading-7 text-gray-300">
        A community football tournament dedicated to promoting
        talent, unity, and sportsmanship across the country.
      </p>
    </div>
  );
};