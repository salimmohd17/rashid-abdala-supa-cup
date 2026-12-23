import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaArrowRight,
  FaBroadcastTower,
  FaCalendarAlt,
  FaCheck,
  FaClock,
  FaFacebook,
  FaMapMarkerAlt,
  FaShareAlt,
  FaYoutube,
} from "react-icons/fa";

import { StreamPlayer, TeamLogo } from "../Shared";
import { parseStreamUrl } from "../../utils/streamUrl";

export const LiveStage = ({
  activeStream,
  liveStreams = [],
  linkedMatch = null,
  onSelectStream,
}) => {
  const [copied, setCopied] = useState(false);

  if (!activeStream) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center text-white shadow-2xl">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
          <FaBroadcastTower className="text-2xl" />
        </div>
        <h3 className="text-2xl font-bold">No Broadcast Selected</h3>
        <p className="mx-auto mt-2 max-w-md text-slate-400">
          Select any live stream, upcoming match, or saved replay below to start
          watching.
        </p>
      </div>
    );
  }

  const isLive = activeStream.status === "Live";
  const isScheduled = activeStream.status === "Scheduled";
  const mediaUrl =
    activeStream.status === "Recorded"
      ? activeStream.replayUrl || activeStream.streamUrl
      : activeStream.streamUrl || activeStream.replayUrl;

  const parsed = parseStreamUrl(mediaUrl);
  const platform =
    parsed.platform !== "none"
      ? parsed.platform
      : activeStream.platform || "youtube";

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}/live?watch=${activeStream.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      id="live-stage"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-2xl sm:p-8"
    >
      {/* Channel Switcher (when multiple live broadcasts are running) */}
      {liveStreams.length > 1 && (
        <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            Channels Live:
          </span>

          {liveStreams.map((ch) => {
            const isActive = ch.id === activeStream.id;
            const chPlatform =
              parseStreamUrl(ch.streamUrl || ch.replayUrl).platform !== "none"
                ? parseStreamUrl(ch.streamUrl || ch.replayUrl).platform
                : ch.platform;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectStream?.(ch)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-md"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                {chPlatform === "facebook" ? (
                  <FaFacebook className={isActive ? "text-blue-700" : "text-blue-400"} />
                ) : (
                  <FaYoutube className={isActive ? "text-red-700" : "text-red-400"} />
                )}
                <span className="max-w-[200px] truncate">{ch.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Optional Live Scoreboard Bar for Linked Match */}
      {linkedMatch && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/90 px-5 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <TeamLogo
              src={linkedMatch.teamOne?.logo}
              alt={linkedMatch.teamOne?.name}
              variant="fixture"
            />
            <span className="text-sm font-bold sm:text-base">
              {linkedMatch.teamOne?.name}
            </span>
          </div>

          <div className="text-center">
            <span className="inline-block rounded-lg bg-slate-800 px-4 py-1 font-mono text-lg font-black text-amber-400 sm:text-xl">
              {linkedMatch.status === "Finished" || linkedMatch.status === "Live"
                ? `${linkedMatch.scoreOne ?? 0} - ${linkedMatch.scoreTwo ?? 0}`
                : "VS"}
            </span>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {linkedMatch.stage}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-bold sm:text-base">
              {linkedMatch.teamTwo?.name}
            </span>
            <TeamLogo
              src={linkedMatch.teamTwo?.logo}
              alt={linkedMatch.teamTwo?.name}
              variant="fixture"
            />
          </div>
        </div>
      )}

      {/* Player */}
      <StreamPlayer
        key={activeStream.id}
        url={mediaUrl}
        title={activeStream.title}
        thumbnail={activeStream.thumbnail}
        status={activeStream.status}
        platform={platform}
        defaultAspect={activeStream.aspect || "landscape"}
        autoEmbed={!isScheduled && Boolean(mediaUrl)}
        showFallbackBar={true}
      />

      {/* Info Bar Below Player */}
      <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {isLive ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                Live Now
              </span>
            ) : isScheduled ? (
              <span className="rounded-full bg-amber-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-950">
                Upcoming Broadcast
              </span>
            ) : (
              <span className="rounded-full bg-slate-800 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                Saved Replay
              </span>
            )}

            {activeStream.type && (
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">
                {activeStream.type}
              </span>
            )}

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white ${
                platform === "facebook"
                  ? "bg-blue-600"
                  : platform === "youtube"
                  ? "bg-red-600"
                  : "bg-slate-700"
              }`}
            >
              {platform === "facebook" ? <FaFacebook /> : <FaYoutube />}
              {platform === "facebook" ? "Facebook Live" : "YouTube Live"}
            </span>
          </div>

          <h2 className="text-2xl font-black text-white sm:text-3xl">
            {activeStream.title}
          </h2>

          {activeStream.description && (
            <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              {activeStream.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <FaCalendarAlt className="text-amber-400" />
              {activeStream.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaClock className="text-amber-400" />
              {activeStream.time || "3:00 PM"}
            </span>
            {activeStream.venue && (
              <span className="inline-flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-amber-400" />
                {activeStream.venue}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            {copied ? (
              <>
                <FaCheck className="text-green-400" />
                Link Copied
              </>
            ) : (
              <>
                <FaShareAlt className="text-amber-400" />
                Share
              </>
            )}
          </button>

          {linkedMatch && (
            <NavLink
              to={`/matches/${linkedMatch.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Match Details
              <FaArrowRight className="text-xs" />
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};
