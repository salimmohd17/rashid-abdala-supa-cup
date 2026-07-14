import { Link } from "react-router-dom";
import logos from "../../../assets/images/logos.jpg";

 export  const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-4">
        <img
        src={logos}
        alt="Rashid Abdallah Super Cup"
        className=" h-18 w-24"/>
        <div>
            <h1 className="text-2xl font-bold">Rashid Abdallah</h1>
            <p className="text-md font-semibold text-gray-600">Super Cup</p>
        </div>
    </Link>
  );
};

