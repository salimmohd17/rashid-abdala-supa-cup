import React, { useState } from "react";
import { FaNewspaper, FaPlus, FaTrash, FaEdit, FaTimes, FaSearch } from "react-icons/fa";
import { useTournament } from "../../../context/TournamentContext";

export const AdminNews = () => {
  const { newsList, addNews, updateNews, deleteNews } = useTournament();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);

  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Tournament");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");

  const filteredNews = newsList.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenCreate = () => {
    setEditingArticle(null);
    setTitle("");
    setCategory("Tournament");
    setExcerpt("");
    setContent("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (article) => {
    setEditingArticle(article);
    setTitle(article.title);
    setCategory(article.category);
    setExcerpt(article.excerpt);
    setContent(article.content);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !excerpt) return;

    if (editingArticle) {
      updateNews(editingArticle.id, {
        title,
        category,
        excerpt,
        content
      });
    } else {
      addNews({
        title,
        category,
        excerpt,
        content
      });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h3 className="text-xl font-bold text-white">News & Article Manager</h3>
          <p className="text-xs text-slate-400 mt-1">
            Publish tournament updates, match reports, and announcements.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-amber-500/10 self-start sm:self-auto"
        >
          <FaPlus /> Post News Article
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search news titles or categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
        <span className="text-xs text-slate-400 font-semibold">{filteredNews.length} Articles</span>
      </div>

      {/* News List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNews.map((article) => (
          <div
            key={article.id}
            className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold px-2.5 py-1 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                  {article.category}
                </span>
                <span className="text-[11px] text-slate-400">{article.date}</span>
              </div>

              <h4 className="font-bold text-white text-base leading-snug line-clamp-2">{article.title}</h4>
              <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{article.excerpt}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
              <span className="text-slate-500">By {article.author}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(article)}
                  className="p-2 text-slate-400 hover:text-amber-400 bg-slate-800 rounded-lg transition"
                  title="Edit Article"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Delete article?")) deleteNews(article.id);
                  }}
                  className="p-2 text-slate-400 hover:text-red-400 bg-slate-800 rounded-lg transition"
                  title="Delete Article"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* News Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">
                {editingArticle ? "Edit Article" : "Post News Article"}
              </h4>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ukunda FC Secures Important Win"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                >
                  <option value="Tournament">Tournament</option>
                  <option value="Matches">Matches</option>
                  <option value="Teams">Teams</option>
                  <option value="Players">Players</option>
                  <option value="Community">Community</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Short Summary (Excerpt)</label>
                <textarea
                  rows="2"
                  required
                  placeholder="Brief summary displayed in news grid..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Full Article Content</label>
                <textarea
                  rows="5"
                  required
                  placeholder="Full text of the news report..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 py-3 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-amber-400"
                >
                  {editingArticle ? "Save Changes" : "Publish Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminNews;
