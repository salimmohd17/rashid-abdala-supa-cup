import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBroadcastTower,
  FaCheckCircle,
  FaEdit,
  FaExternalLinkAlt,
  FaFacebook,
  FaHistory,
  FaPlay,
  FaPlus,
  FaStopCircle,
  FaTimes,
  FaTrash,
  FaYoutube,
} from "react-icons/fa";

import { useTournament } from "../../../context/TournamentContext";
import { parseStreamUrl } from "../../../utils/streamUrl";
import { StreamPlayer } from "../../../Components/Shared";

const STATUS_FILTERS = ["ALL", "Live", "Scheduled", "Recorded"];

const emptyForm = {
  title: "",
  description: "",
  type: "Match",
  platform: "youtube",
  status: "Scheduled",
  streamUrl: "",
  replayUrl: "",
  thumbnail: "",
  date: new Date().toISOString().split("T")[0],
  time: "3:00 PM",
  duration: "90 mins",
  venue: "Ukunda Grounds",
  matchId: "",
};

export const AdminLive = () => {
  const {
    streams,
    matches,
    addStream,
    updateStream,
    deleteStream,
    goLiveStream,
    endStreamAndSaveReplay,
  } = useTournament();

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStream, setEditingStream] = useState(null);
  const [form, setForm] = useState(emptyForm);

  // End stream & save replay modal
  const [endingStream, setEndingStream] = useState(null);
  const [replayUrlInput, setReplayUrlInput] = useState("");
  const [replayDuration, setReplayDuration] = useState("1:35:00");
  const [saveToGallery, setSaveToGallery] = useState(true);

  const liveCount = streams.filter((s) => s.status === "Live").length;
  const scheduledCount = streams.filter((s) => s.status === "Scheduled").length;
  const recordedCount = streams.filter((s) => s.status === "Recorded").length;

  const filteredStreams = streams.filter((s) =>
    statusFilter === "ALL" ? true : s.status === statusFilter
  );

  const detectedUrlInfo = parseStreamUrl(form.streamUrl || form.replayUrl);

  const openCreateModal = () => {
    setEditingStream(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (stream) => {
    setEditingStream(stream);
    setForm({
      title: stream.title || "",
      description: stream.description || "",
      type: stream.type || "Match",
      platform: stream.platform || "youtube",
      status: stream.status || "Scheduled",
      streamUrl: stream.streamUrl || "",
      replayUrl: stream.replayUrl || "",
      thumbnail: stream.thumbnail || "",
      date: stream.date || new Date().toISOString().split("T")[0],
      time: stream.time || "3:00 PM",
      duration: stream.duration || "90 mins",
      venue: stream.venue || "Ukunda Grounds",
      matchId: stream.matchId ? String(stream.matchId) : "",
    });
    setIsModalOpen(true);
  };

  const handleSaveStream = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const urlInfo = parseStreamUrl(form.streamUrl || form.replayUrl);
    const resolvedPlatform =
      urlInfo.platform === "youtube" || urlInfo.platform === "facebook"
        ? urlInfo.platform
        : form.platform;

    const payload = {
      ...form,
      title: form.title.trim(),
      platform: resolvedPlatform,
      thumbnail:
        form.thumbnail.trim() ||
        urlInfo.thumbnail ||
        "/images/heroes/matches.jpg",
      matchId: form.matchId ? Number(form.matchId) : null,
      duration: form.status === "Live" ? "LIVE" : form.duration,
      replayUrl:
        form.status === "Recorded"
          ? (form.replayUrl || form.streamUrl).trim()
          : form.replayUrl.trim(),
    };

    if (editingStream) {
      updateStream(editingStream.id, payload);
    } else {
      addStream(payload);
    }

    setIsModalOpen(false);
    setEditingStream(null);
    setForm(emptyForm);
  };

  const openEndModal = (stream) => {
    setEndingStream(stream);
    setReplayUrlInput(stream.replayUrl || stream.streamUrl || "");
    setReplayDuration(stream.type === "Show" ? "45:00" : "1:35:00");
    setSaveToGallery(true);
  };

  const handleConfirmEnd = (e) => {
    e.preventDefault();
    if (!endingStream) return;
    endStreamAndSaveReplay(endingStream.id, replayUrlInput, {
      saveToGallery,
      duration: replayDuration || "Full Replay",
    });
    setEndingStream(null);
    setReplayUrlInput("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 lg:flex-row lg:items-center">
        <div>
          <h3 className="text-xl font-bold text-white">
            Live Broadcasts & Replays Manager
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Schedule Rashid Abdallah Supacup matches & shows on YouTube or Facebook, go live, and save finished broadcasts to Replays.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/live"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-slate-700 hover:text-white"
          >
            <FaExternalLinkAlt /> View Public Live Hub
          </Link>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/10 transition hover:bg-amber-400"
          >
            <FaPlus /> Add Broadcast / Replay
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Now
            </p>
            <h4 className="mt-1 text-3xl font-black text-red-400">{liveCount}</h4>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-xl text-red-400">
            <FaBroadcastTower />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Scheduled
            </p>
            <h4 className="mt-1 text-3xl font-black text-amber-400">
              {scheduledCount}
            </h4>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-xl text-amber-400">
            <FaPlay />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Saved Replays
            </p>
            <h4 className="mt-1 text-3xl font-black text-green-400">
              {recordedCount}
            </h4>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-xl text-green-400">
            <FaHistory />
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900 p-2">
        {STATUS_FILTERS.map((sf) => (
          <button
            key={sf}
            type="button"
            onClick={() => setStatusFilter(sf)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              statusFilter === sf
                ? "bg-amber-500 text-slate-950"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {sf === "ALL" ? `All (${streams.length})` : sf}
          </button>
        ))}
      </div>

      {/* Streams List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredStreams.map((stream) => {
          const isLive = stream.status === "Live";
          const isScheduled = stream.status === "Scheduled";
          const urlInfo = parseStreamUrl(stream.replayUrl || stream.streamUrl);
          const platform =
            urlInfo.platform === "youtube" || urlInfo.platform === "facebook"
              ? urlInfo.platform
              : stream.platform;
          const poster =
            stream.thumbnail || urlInfo.thumbnail || "/images/heroes/matches.jpg";

          return (
            <div
              key={stream.id}
              className="flex flex-col gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700 lg:flex-row lg:items-center"
            >
              {/* Thumbnail */}
              <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-slate-950 sm:w-52">
                <img
                  src={poster}
                  alt={stream.title}
                  onError={(e) => {
                    e.currentTarget.src = "/images/heroes/matches.jpg";
                  }}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    isLive
                      ? "bg-red-600 text-white"
                      : isScheduled
                      ? "bg-amber-500 text-slate-950"
                      : "bg-slate-950/90 text-green-400"
                  }`}
                >
                  {isLive && (
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  )}
                  {stream.status}
                </span>

                <span
                  className={`absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                    platform === "facebook" ? "bg-blue-600" : "bg-red-600"
                  }`}
                >
                  {platform === "facebook" ? <FaFacebook /> : <FaYoutube />}
                  {platform === "facebook" ? "Facebook" : "YouTube"}
                </span>
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-400">
                    {stream.type}
                  </span>
                  <span className="text-xs text-slate-400">
                    {stream.date} • {stream.time}
                  </span>
                  {stream.venue && (
                    <span className="text-xs text-slate-500">
                      • {stream.venue}
                    </span>
                  )}
                </div>

                <h4 className="truncate text-base font-bold text-white">
                  {stream.title}
                </h4>

                <p className="line-clamp-1 text-xs text-slate-400">
                  {stream.streamUrl || stream.replayUrl || "No URL added yet"}
                </p>
              </div>

              {/* Actions */}
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {isScheduled && (
                  <button
                    type="button"
                    onClick={() => goLiveStream(stream.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-500"
                  >
                    <FaBroadcastTower /> Go Live
                  </button>
                )}

                {isLive && (
                  <button
                    type="button"
                    onClick={() => openEndModal(stream)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-green-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-green-500"
                  >
                    <FaStopCircle /> End & Save Replay
                  </button>
                )}

                <Link
                  to={`/live?watch=${stream.id}`}
                  target="_blank"
                  className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-200 transition hover:bg-slate-700"
                  title="Open on public Live Hub"
                >
                  <FaExternalLinkAlt />
                </Link>

                <button
                  type="button"
                  onClick={() => openEditModal(stream)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-bold text-amber-400 transition hover:bg-slate-700"
                >
                  <FaEdit /> Edit
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("Delete this broadcast?")) {
                      deleteStream(stream.id);
                    }
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-800 p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
                  title="Delete Broadcast"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredStreams.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900 py-14 text-center text-sm text-slate-400">
            No broadcasts in this filter yet.
          </div>
        )}
      </div>

      {/* Add / Edit Broadcast Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h4 className="text-lg font-bold text-white">
                  {editingStream ? "Edit Broadcast" : "Add Match / Show Broadcast"}
                </h4>
                <p className="mt-0.5 text-xs text-slate-400">
                  Paste any YouTube or Facebook Live / video URL — the player converts it automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl bg-slate-800 p-2 text-slate-400 hover:text-white"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveStream} className="space-y-4 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-300">
                  Broadcast Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Semi-Final Live: Ukunda FC vs Tiwi Stars"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  >
                    <option value="Match">Match</option>
                    <option value="Show">Show</option>
                    <option value="Ceremony">Ceremony</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Platform
                  </label>
                  <select
                    value={form.platform}
                    onChange={(e) =>
                      setForm({ ...form, platform: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  >
                    <option value="youtube">YouTube</option>
                    <option value="facebook">Facebook</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  >
                    <option value="Scheduled">Scheduled (Upcoming)</option>
                    <option value="Live">Live Now</option>
                    <option value="Recorded">Recorded (Replay)</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="font-semibold text-slate-300">
                    YouTube or Facebook Stream URL
                  </label>
                  {detectedUrlInfo.platform !== "none" && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                        detectedUrlInfo.platform === "facebook"
                          ? "bg-blue-600"
                          : detectedUrlInfo.platform === "youtube"
                          ? "bg-red-600"
                          : "bg-slate-700"
                      }`}
                    >
                      <FaCheckCircle /> Detected: {detectedUrlInfo.platformLabel}
                    </span>
                  )}
                </div>
                <input
                  type="url"
                  value={form.streamUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    const info = parseStreamUrl(val);
                    setForm((prev) => ({
                      ...prev,
                      streamUrl: val,
                      platform:
                        info.platform === "youtube" || info.platform === "facebook"
                          ? info.platform
                          : prev.platform,
                    }));
                  }}
                  placeholder="https://www.youtube.com/watch?v=... or https://www.facebook.com/.../videos/..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-300">
                  Saved Replay URL (Optional — defaults to Stream URL)
                </label>
                <input
                  type="url"
                  value={form.replayUrl}
                  onChange={(e) => setForm({ ...form, replayUrl: e.target.value })}
                  placeholder="Leave blank if replay uses the same YouTube/Facebook link"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* Live Embed Preview */}
              {(form.streamUrl || form.replayUrl) && (
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Player Preview
                  </p>
                  <StreamPlayer
                    url={form.streamUrl || form.replayUrl}
                    title={form.title || "Preview"}
                    thumbnail={form.thumbnail}
                    status={form.status}
                    platform={form.platform}
                    autoEmbed={false}
                    showFallbackBar={false}
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block font-semibold text-slate-300">
                  Link to Tournament Match (Optional)
                </label>
                <select
                  value={form.matchId}
                  onChange={(e) => setForm({ ...form, matchId: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                >
                  <option value="">None (Standalone show / ceremony)</option>
                  {matches.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.stage}: {m.teamOne?.name} vs {m.teamTwo?.name} ({m.date})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Time
                  </label>
                  <input
                    type="text"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    placeholder="3:00 PM"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    placeholder="1:35:00"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Venue / Studio
                  </label>
                  <input
                    type="text"
                    value={form.venue}
                    onChange={(e) => setForm({ ...form, venue: e.target.value })}
                    placeholder="Ukunda Grounds"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-300">
                    Thumbnail URL (Auto for YouTube)
                  </label>
                  <input
                    type="text"
                    value={form.thumbnail}
                    onChange={(e) =>
                      setForm({ ...form, thumbnail: e.target.value })
                    }
                    placeholder="/images/heroes/matches.jpg"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-300">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Short description viewers will see on the Live Hub..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-xl bg-slate-800 py-3 font-bold text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-amber-500 py-3 font-bold text-slate-950 hover:bg-amber-400"
                >
                  {editingStream ? "Save Changes" : "Publish Broadcast"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* End Stream & Save Replay Modal */}
      {endingStream && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md space-y-5 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">
                End Live & Save Replay
              </h4>
              <button
                type="button"
                onClick={() => setEndingStream(null)}
                className="text-slate-400 hover:text-white"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleConfirmEnd} className="space-y-4 text-xs">
              <p className="leading-5 text-slate-300">
                Mark <strong>{endingStream.title}</strong> as finished and archive it so fans can replay it anytime on YouTube/Facebook.
              </p>

              <div>
                <label className="mb-1 block font-semibold text-slate-300">
                  Saved Replay URL
                </label>
                <input
                  type="url"
                  value={replayUrlInput}
                  onChange={(e) => setReplayUrlInput(e.target.value)}
                  placeholder="Uses the same YouTube/Facebook link automatically"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-300">
                  Replay Duration
                </label>
                <input
                  type="text"
                  value={replayDuration}
                  onChange={(e) => setReplayDuration(e.target.value)}
                  placeholder="e.g. 1:35:00"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950 p-3">
                <input
                  type="checkbox"
                  checked={saveToGallery}
                  onChange={(e) => setSaveToGallery(e.target.checked)}
                  className="h-4 w-4 accent-amber-500"
                />
                <span className="text-slate-200">
                  Also save replay into Gallery → Videos
                </span>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEndingStream(null)}
                  className="flex-1 rounded-xl bg-slate-800 py-3 font-bold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-500"
                >
                  End & Save Replay
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLive;
