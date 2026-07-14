

 import { NavLink } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";

export const NewsCard = ({ news }) => {
  const {
    title,
    slug,
    image,
    summary,
    category,
    date,
  } = news;

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="space-y-4 p-6">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700 ">
          {category}
        </span>

        <h3 className="text-2xl font-bold text-slate-900 line-clamp-2">
          {title}
        </h3>

        <p className="text-gray-600 line-clamp-3">
          {summary}
        </p>

        <div className="flex items-center gap-2 text-gray-500">
          <FaCalendarAlt className="text-amber-500" />
          <span>{date}</span>
        </div>

        <NavLink
          to={`/news/${slug}`}
          className="inline-flex items-center gap-2 font-semibold text-amber-500 transition-colors duration-300 hover:text-amber-600"
        >
          Read More
          <FaArrowRight className="text-sm" />
        </NavLink>
      </div>
    </article>
  );
};
