import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";


export const BackButton = () => {

  return (

    <Link
      to="/honors"
      className="
        inline-flex
        items-center
        gap-2
        mb-10
        font-bold
        text-amber-500
        hover:text-amber-600
        transition
      "
    >

      <FaArrowLeft />

      Back to Honors

    </Link>

  );

};