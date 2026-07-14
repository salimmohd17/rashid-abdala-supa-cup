import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { latestNews } from "../../../constants";
import { NewsCard } from ".";

export const LatestNews = () => {
  return (
    <section className="bg-slate-100 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Latest News
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Stay updated with the latest announcements, match reports,
            tournament news, and community stories from the Rashid Abdalla
            Super Cup.
          </p>
        </div>

        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestNews.map((news) => (
            <NewsCard
              key={news.id}
              news={news}
            />
          ))}
        </div>

     
        <div className="mt-12 flex justify-center">
          <NavLink
            to="/news"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-500 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-500 hover:text-white"
          >
            View All News
            <FaArrowRight />
          </NavLink>
        </div>
      </div>
    </section>
  );
};