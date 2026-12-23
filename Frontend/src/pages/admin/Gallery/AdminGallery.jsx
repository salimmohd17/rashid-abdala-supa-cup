import React, { useState } from "react";
import { FaImage, FaVideo, FaPlus, FaTrash, FaTimes } from "react-icons/fa";
import { useTournament } from "../../../context/TournamentContext";
import { parseStreamUrl } from "../../../utils/streamUrl";

export const AdminGallery = () => {
  const { galleryList, videosList, addGalleryItem, deleteGalleryItem, addVideoItem, deleteVideoItem } = useTournament();
  const [activeTab, setActiveTab] = useState("PHOTOS");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Matches");
  const [imageUrl, setImageUrl] = useState("/images/logo/placeholder-logo.jpg");
  const [videoUrl, setVideoUrl] = useState("");
  const [duration, setDuration] = useState("4:30");

  const handleAddMedia = (e) => {
    e.preventDefault();
    if (!title) return;

    if (activeTab === "PHOTOS") {
      addGalleryItem({
        title,
        category,
        image: imageUrl || "/images/logo/placeholder-logo.jpg"
      });
    } else {
      const parsed = parseStreamUrl(videoUrl);
      addVideoItem({
        title,
        category,
        thumbnail: parsed.thumbnail || "/images/logo/placeholder-logo.jpg",
        url: videoUrl.trim(),
        platform: parsed.platform === "facebook" ? "facebook" : "youtube",
        duration: duration || "5:00"
      });
    }

    setTitle("");
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h3 className="text-xl font-bold text-white">Gallery & Media Manager</h3>
          <p className="text-xs text-slate-400 mt-1">
            Manage tournament match photography and video highlights.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab("PHOTOS")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
                activeTab === "PHOTOS" ? "bg-amber-500 text-slate-950" : "text-slate-400"
              }`}
            >
              <FaImage /> Photos ({galleryList.length})
            </button>
            <button
              onClick={() => setActiveTab("VIDEOS")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
                activeTab === "VIDEOS" ? "bg-amber-500 text-slate-950" : "text-slate-400"
              }`}
            >
              <FaVideo /> Videos ({videosList.length})
            </button>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-amber-500/10"
          >
            <FaPlus /> Add {activeTab === "PHOTOS" ? "Photo" : "Video"}
          </button>
        </div>
      </div>

      {/* Media Grid */}
      {activeTab === "PHOTOS" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryList.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group relative flex flex-col justify-between"
            >
              <div className="h-44 bg-slate-950 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => { e.target.src = "/images/logo/placeholder-logo.jpg"; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                  {item.category || "Tournament"}
                </span>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                <button
                  onClick={() => {
                    if (window.confirm("Delete image?")) deleteGalleryItem(item.id);
                  }}
                  className="text-slate-400 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/10 transition shrink-0"
                  title="Delete Photo"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {videosList.map((video) => (
            <div
              key={video.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-4 space-y-3"
            >
              <div className="h-40 bg-slate-950 rounded-xl overflow-hidden relative flex items-center justify-center">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  onError={(e) => { e.target.src = "/images/logo/placeholder-logo.jpg"; }}
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute h-12 w-12 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center text-lg shadow-lg">
                  <FaVideo />
                </div>
                <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  {video.duration || "5:00"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{video.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{video.category || "Highlights"}</p>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm("Delete video highlight?")) deleteVideoItem(video.id);
                  }}
                  className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition shrink-0"
                  title="Delete Video"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Media Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">
                Add {activeTab === "PHOTOS" ? "Gallery Photo" : "Video Highlight"}
              </h4>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAddMedia} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Opening Ceremony Kickoff"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Category</label>
                <input
                  type="text"
                  placeholder="e.g. Matchday 1 / Final"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              {activeTab === "PHOTOS" ? (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Image URL / Path</label>
                  <input
                    type="text"
                    placeholder="/images/gallery/photo1.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">YouTube or Facebook Video URL</label>
                    <input
                      type="text"
                      placeholder="https://www.youtube.com/watch?v=... or Facebook video URL"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 6:15"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                    />
                  </div>
                </>
              )}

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
                  Add Media Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
