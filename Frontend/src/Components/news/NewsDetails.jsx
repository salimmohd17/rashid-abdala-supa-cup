import { Link, Navigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import { news } from "../../data/news";

import {
  ArticleHeader,
  ArticleBody,
  ReadingTime,
  ShareButtons,
  RelatedNews,
  ArticleNavigation,
} from ".";

export const NewsDetails = () => {
  const { slug } = useParams();

  // Find the selected article
  const article = news.find(
    (item) => item.slug === slug && item.published
  );

  // Redirect if article doesn't exist
  if (!article) {
    return <Navigate to="/news" replace />;
  }

  // Published articles only
  const publishedArticles = news.filter(
    (item) => item.published
  );

  // Current article index
  const currentIndex = publishedArticles.findIndex(
    (item) => item.slug === slug
  );

  // Previous article
  const previous =
    currentIndex > 0
      ? publishedArticles[currentIndex - 1]
      : null;

  // Next article
  const next =
    currentIndex < publishedArticles.length - 1
      ? publishedArticles[currentIndex + 1]
      : null;

  return (
    <main className="bg-stone-200 py-16">
      <div className="mx-auto max-w-5xl px-6">

        {/* Back Button */}

        <div className="mb-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:text-amber-500 hover:shadow-md"
          >
            <FaArrowLeft />

            Back to News
          </Link>
        </div>

        {/* Article Header */}

        <ArticleHeader article={article} />

        {/* Reading Time */}

        <ReadingTime
          content={article.content}
        />

        {/* Article Body */}

        <ArticleBody
          content={article.content}
        />

        {/* Share Buttons */}

        <ShareButtons article={article} />

        {/* Previous / Next Navigation */}

        <ArticleNavigation
          previous={previous}
          next={next}
        />

        {/* Related Articles */}

        <RelatedNews
          articles={publishedArticles}
          currentArticle={article}
        />

      </div>
    </main>
  );
};

export default NewsDetails;