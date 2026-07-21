import logos from "../../../assets/images/logos.jpg";

export const FooterBrand = () => {
  return (
    <div className="max-w-sm">
      {/* Logo */}

      <img
        src={logos}
        alt="Rashid Abdalla Super Cup Logo"
        className="mb-5 h-20 w-auto object-contain transition-transform duration-300 hover:scale-105"
      />

      {/* Tournament Name */}

      <h2 className="text-3xl font-bold leading-tight text-white">
        Rashid Abdalla
      </h2>

      <h3 className="text-3xl font-bold text-amber-400">
        Super Cup
      </h3>

      {/* Motto */}

      <p className="mt-5 italic text-slate-400">
        “Sisemi Kitu!!”
      </p>

      {/* Description */}

      <p className="mt-5 leading-7 text-slate-300">
        A community football tournament dedicated to promoting
        football talent, unity, and sportsmanship across Kwale
        County while inspiring the next generation of players.
      </p>
    </div>
  );
};