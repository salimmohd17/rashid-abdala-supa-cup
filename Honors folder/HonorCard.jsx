import { FaArrowRight } from "react-icons/fa";

export function HonorCard({
  image,
  year,
  title,
  name,
  subtitle,
  buttonText = "View Details",
  children,
  onViewProfile,
  onButtonClick,
}) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="bg-amber-500 text-white py-3 text-center font-bold">
        {year}
      </div>
      <div className="flex justify-center mt-8">
        <img
          src={image}
          alt={name}
          className="w-28 h-28 rounded-full object-cover border-4 border-amber-100"
        />
      </div>
      <div className="text-center px-6 mt-6">
        <p className="uppercase text-amber-500 font-bold text-sm">
          {title}
        </p>
        <h3 className="text-2xl font-extrabold text-slate-800 mt-2">
          {name}
        </h3>
        <p className="text-slate-500 mt-2">
          {subtitle}
        </p>
      </div>
      <div className="px-6 py-5 space-y-3">
        {children}
      </div>
      <div className="p-6">
        <button
  onClick={()=>{
    if(onButtonClick){onButtonClick();}else if (onViewProfile){onViewProfile();}}
  }
  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition"
>
  {buttonText}
  <FaArrowRight />
</button>
      </div>
    </div>
  );
}