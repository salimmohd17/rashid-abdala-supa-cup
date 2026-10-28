import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import { news as staticNews, newsCategories } from "../../data/news";
import { useTournament } from "../../context/TournamentContext";

import {
  FeaturedNews,
  CategoryFilter,
  NewsGrid,
  Sidebar,
  Pagination,
} from ".";

import { PageHero } from "../Shared";

export const News = () => {
  const { newsList } = useTournament();
  const activeNews = newsList || staticNews;

  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const newsPerPage = 6;

  const featuredArticle = activeNews.find(
    (article) => article.featured && article.published
  ) || activeNews[0];

  const publishedNews = useMemo(
    () =>
      activeNews.filter(
        (article) => article.published && article.id !== featuredArticle?.id
      ),
    [activeNews, featuredArticle]
  );

  const filteredNews = useMemo(() => {
    if (activeCategory === "All") {
      return publishedNews;
    }

    return publishedNews.filter(
      (article) => article.category === activeCategory
    );
  }, [activeCategory, publishedNews]);

  const categoryCounts = useMemo(() => {
    const counts = {
      All: publishedNews.length,
    };

    newsCategories.forEach((category) => {
      if (category !== "All") {
        counts[category] = publishedNews.filter(
          (article) => article.category === category
        ).length;
      }
    });

    return counts;
  }, [publishedNews]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const totalPages = Math.ceil(
    filteredNews.length / newsPerPage
  );

  const paginatedNews = filteredNews.slice(
    (currentPage - 1) * newsPerPage,
    currentPage * newsPerPage
  );

  return (
    <main className="bg-slate-50">
      {/* Hero */}
      <PageHero
        badge="Rashid Abdalla Supacup"
        title="Tournament News"
        description="Stay updated with match reports, tournament announcements, exclusive interviews and community stories from the Rashid Abdalla Supacup."
        backgroundImage="/images/heroes/news.jpg"
      />

      {/* Main Content */}
      <motion.div
        className="mx-auto max-w-7xl px-6 py-16"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Featured */}
        {featuredArticle && (
          <section className="mb-14">
            <FeaturedNews article={featuredArticle} />
          </section>
        )}

        {/* Categories */}
        <CategoryFilter
          categories={newsCategories}
          categoryCounts={categoryCounts}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Content */}
        <section className="mt-12 grid gap-10 lg:grid-cols-3">
          {/* News Grid */}
          <div className="lg:col-span-2">
            {paginatedNews.length > 0 ? (
              <>
                <NewsGrid articles={paginatedNews} />

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
                <h3 className="text-xl font-semibold text-slate-800">
                  No articles found
                </h3>

                <p className="mt-3 text-slate-500">
                  There are currently no news articles in this category.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <Sidebar latestNews={publishedNews} />
          </aside>
        </section>
      </motion.div>
    </main>
  );
};

export default News;