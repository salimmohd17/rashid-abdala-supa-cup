import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaClock,
  FaFacebook,
  FaMapMarkerAlt,
  FaPlay,
  FaYoutube,
} from "react-icons/fa";

import { parseStreamUrl } from "../../utils/streamUrl";

export const StreamCard = ({ stream, isSelected = false, onSelect }) => {
  const isLive = stream.status === "Live";
  const isScheduled = stream.status === "Scheduled";
  const activeUrl =
    stream.status === "Recorded"
      ? stream.replayUrl || stream.streamUrl
      : stream.streamUrl || stream.replayUrl;

  const parsed = parseStreamUrl(activeUrl);
  const platform =
    parsed.platform !== "none" ? parsed.platform : stream.platform || "youtube";
  const isYouTube = platform === "youtube";
  const isFacebook = platform === "facebook";
  const poster =
    stream.thumbnail || parsed.thumbnail || "/images/heroes/matches.jpg";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect?.(stream)}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white shadow-md transition-all duration-300 hover:shadow-xl ${
        isSelected
          ? "border-amber-500 ring-2 ring-amber-500/40"
          : "border-slate-200"
      }`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-slate-900">
        <img
          src={poster}
          alt={stream.title}
          onError={(e) => {
            e.currentTarget.src = "/images/heroes/matches.jpg";
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Status Badge */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          {isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
              Live
            </span>
          ) : isScheduled ? (
            <span className="rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950 shadow-md">
              Upcoming
            </span>
          ) : (
            <span className="rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400 backdrop-blur">
              Replay
            </span>
          )}

          {stream.type && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-800 backdrop-blur">
              {stream.type}
            </span>
          )}
        </div>

        {/* Platform Pill */}
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-white shadow-md ${
            isYouTube
              ? "bg-red-600"
              : isFacebook
              ? "bg-blue-600"
              : "bg-slate-700"
          }`}
        >
          {isYouTube ? (
            <FaYoutube />
          ) : isFacebook ? (
            <FaFacebook />
          ) : null}
          {isYouTube ? "YouTube" : isFacebook ? "Facebook" : "Video"}
        </span>

        {/* Center Play Hover */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition duration-300 group-hover:scale-110 ${
              isLive
                ? "bg-red-600/95 text-white"
                : isScheduled
                ? "bg-slate-900/75 text-amber-400"
                : "bg-amber-500/95 text-slate-950"
            }`}
          >
            <FaPlay className="ml-0.5 text-lg" />
          </span>
        </div>

        {/* Duration / Status Tag */}
        <span className="absolute bottom-3 right-3 rounded-lg bg-black/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
          {isLive ? "LIVE NOW" : isScheduled ? stream.time || "TBA" : stream.duration || "Replay"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-amber-600">
          {stream.title}
        </h3>

        {stream.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
            {stream.description}
          </p>
        )}

        <div className="mt-auto space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <FaCalendarAlt className="text-amber-500" />
              {stream.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaClock className="text-amber-500" />
              {stream.time || "3:00 PM"}
            </span>
          </div>

          {stream.venue && (
            <div className="flex items-center gap-1.5 truncate">
              <FaMapMarkerAlt className="shrink-0 text-amber-500" />
              <span className="truncate">{stream.venue}</span>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};
