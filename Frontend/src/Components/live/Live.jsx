import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaBroadcastTower,
  FaCalendarAlt,
  FaFacebook,
  FaHistory,
  FaSearch,
  FaYoutube,
} from "react-icons/fa";

import { PageHero } from "../Shared";
import { useTournament } from "../../context/TournamentContext";
import { socialLinks } from "../../constants/socialLink";
import { LiveStage } from "./LiveStage";
import { StreamCard } from "./StreamCard";

const TYPE_FILTERS = ["All", "Match", "Show", "Ceremony"];
const PLATFORM_FILTERS = [
  { label: "All Platforms", value: "all" },
  { label: "YouTube", value: "youtube" },
  { label: "Facebook", value: "facebook" },
];

export const Live = () => {
  const { streams, matches } = useTournament();
  const [searchParams, setSearchParams] = useSearchParams();

  const [typeFilter, setTypeFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const liveStreams = useMemo(
    () => streams.filter((s) => s.status === "Live"),
    [streams]
  );

  const watchParam = searchParams.get("watch");

  const activeStream = useMemo(() => {
    if (watchParam) {
      const fromQuery = streams.find((s) => String(s.id) === String(watchParam));
      if (fromQuery) return fromQuery;
    }
    return (
      liveStreams[0] ||
      streams.find((s) => s.status === "Recorded") ||
      streams[0] ||
      null
    );
  }, [streams, watchParam, liveStreams]);

  const linkedMatch = useMemo(() => {
    if (!activeStream?.matchId) return null;
    return matches.find((m) => String(m.id) === String(activeStream.matchId)) || null;
  }, [activeStream, matches]);

  const filteredStreams = useMemo(() => {
    return streams.filter((stream) => {
      if (typeFilter !== "All" && stream.type !== typeFilter) return false;

      if (platformFilter !== "all") {
        if ((stream.platform || "youtube") !== platformFilter) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${stream.title} ${stream.description || ""} ${stream.venue || ""} ${stream.type || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [streams, typeFilter, platformFilter, searchQuery]);

  const filteredLive = filteredStreams.filter((s) => s.status === "Live");
  const filteredUpcoming = filteredStreams.filter((s) => s.status === "Scheduled");
  const filteredReplays = filteredStreams.filter((s) => s.status === "Recorded");

  const handleSelectStream = (stream) => {
    setSearchParams({ watch: String(stream.id) }, { replace: true });
    const stageEl = document.getElementById("live-stage");
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const youtubeLink = socialLinks.find((s) => s.name.toLowerCase() === "youtube")?.link;
  const facebookLink = socialLinks.find((s) => s.name.toLowerCase() === "facebook")?.link;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <PageHero
        badge="Rashid Abdallah Supacup Live"
        title="Live Matches & Shows"
        description="Watch every Rashid Abdallah Supacup match, pre-match studio show, and ceremony live on YouTube & Facebook — and catch full saved replays anytime."
        backgroundImage="/images/heroes/matches.jpg"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg ${
              liveStreams.length > 0 ? "bg-red-600" : "bg-white/15 backdrop-blur"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                liveStreams.length > 0 ? "animate-pulse bg-white" : "bg-slate-400"
              }`}
            />
            {liveStreams.length > 0
              ? `${liveStreams.length} Live Now`
              : "No Active Streams"}
          </span>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur">
            <FaYoutube className="text-red-400" />
            YouTube Live
          </span>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur">
            <FaFacebook className="text-blue-400" />
            Facebook Live
          </span>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Featured Live / Selected Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <LiveStage
            activeStream={activeStream}
            liveStreams={liveStreams}
            linkedMatch={linkedMatch}
            onSelectStream={handleSelectStream}
          />
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          {/* Type Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {TYPE_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  typeFilter === type
                    ? "bg-amber-500 text-slate-950 shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {type === "All" ? "All Broadcasts" : `${type === "Ceremony" ? "Ceremonies" : `${type}s`}`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Platform Filter */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              {PLATFORM_FILTERS.map((pf) => (
                <button
                  key={pf.value}
                  type="button"
                  onClick={() => setPlatformFilter(pf.value)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    platformFilter === pf.value
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {pf.value === "youtube" && <FaYoutube className="text-red-600" />}
                  {pf.value === "facebook" && <FaFacebook className="text-blue-600" />}
                  {pf.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search matches or shows..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-amber-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Now Section */}
        {filteredLive.length > 0 && (
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                  <FaBroadcastTower />
                </span>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Live Now</h2>
                  <p className="text-sm text-slate-500">
                    Click any live stream to watch on the main stage
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                {filteredLive.length} On Air
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredLive.map((stream) => (
                <StreamCard
                  key={stream.id}
                  stream={stream}
                  isSelected={activeStream?.id === stream.id}
                  onSelect={handleSelectStream}
                />
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Broadcasts */}
        {filteredUpcoming.length > 0 && (
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <FaCalendarAlt />
                </span>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    Upcoming Broadcasts
                  </h2>
                  <p className="text-sm text-slate-500">
                    Scheduled live matches and shows on YouTube & Facebook
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-700">
                {filteredUpcoming.length} Scheduled
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredUpcoming.map((stream) => (
                <StreamCard
                  key={stream.id}
                  stream={stream}
                  isSelected={activeStream?.id === stream.id}
                  onSelect={handleSelectStream}
                />
              ))}
            </div>
          </div>
        )}

        {/* Saved Replays Archive */}
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                <FaHistory />
              </span>
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  Replays Archive
                </h2>
                <p className="text-sm text-slate-500">
                  Missed a match or show? Watch saved broadcasts anytime on demand
                </p>
              </div>
            </div>
            <span className="rounded-full bg-slate-200 px-3.5 py-1 text-xs font-bold text-slate-700">
              {filteredReplays.length} Saved
            </span>
          </div>

          {filteredReplays.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredReplays.map((stream) => (
                <StreamCard
                  key={stream.id}
                  stream={stream}
                  isSelected={activeStream?.id === stream.id}
                  onSelect={handleSelectStream}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <FaHistory className="mx-auto mb-3 text-3xl text-slate-300" />
              <h3 className="text-lg font-bold text-slate-900">
                No replays match your filter
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search or switching platform filters.
              </p>
            </div>
          )}
        </div>

        {/* Follow Official Channels Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 text-center text-white shadow-xl sm:p-12">
          <span className="inline-block rounded-full bg-amber-500/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            Never Miss Kickoff
          </span>
          <h3 className="mt-4 text-2xl font-black sm:text-3xl">
            Follow Rashid Abdallah Supacup Channels
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Subscribe on YouTube and follow us on Facebook to get notified the
            moment matches and studio shows go live.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {youtubeLink && (
              <a
                href={youtubeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-red-700"
              >
                <FaYoutube className="text-lg" />
                Subscribe on YouTube
              </a>
            )}

            {facebookLink && (
              <a
                href={facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <FaFacebook className="text-lg" />
                Follow on Facebook
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Live;
