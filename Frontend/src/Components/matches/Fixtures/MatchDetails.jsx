import { useEffect, useState } from "react";
import { Navigate, NavLink, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaBroadcastTower,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaTrophy,
} from "react-icons/fa";
import { motion } from "framer-motion";

import { fixtures as staticFixtures } from "../../../data";
import { useTournament } from "../../../context/TournamentContext";
import { StreamPlayer, TeamLogo } from "../../Shared";

export const MatchDetails = () => {
  const { id } = useParams();
  const { matches: contextMatches, streams = [] } = useTournament();

  const allMatches = contextMatches || staticFixtures;

  const currentIndex = allMatches.findIndex(
    (match) => String(match.id) === String(id)
  );

  if (currentIndex === -1) {
    return <Navigate to="/matches/fixtures" replace />;
  }

  const fixture = allMatches[currentIndex];
  const linkedStream = streams.find(
    (s) => s.matchId !== null && String(s.matchId) === String(fixture.id)
  );
  const broadcastUrl =
    fixture.status === "Finished"
      ? fixture.replayUrl ||
        linkedStream?.replayUrl ||
        fixture.streamUrl ||
        linkedStream?.streamUrl ||
        ""
      : fixture.streamUrl ||
        linkedStream?.streamUrl ||
        fixture.replayUrl ||
        linkedStream?.replayUrl ||
        "";
  const isLiveBroadcast =
    fixture.status === "Live" || linkedStream?.status === "Live";
  const streamStatus = isLiveBroadcast
    ? "Live"
    : fixture.status === "Finished" || linkedStream?.status === "Recorded"
    ? "Recorded"
    : "Scheduled";

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const datetimeStr = fixture.datetime || `${fixture.date}T15:00:00`;
    const targetDate = new Date(datetimeStr).getTime();

    if (isNaN(targetDate)) return;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [fixture]);

  const previousMatch = currentIndex > 0 ? allMatches[currentIndex - 1] : null;
  const nextMatch = currentIndex < allMatches.length - 1 ? allMatches[currentIndex + 1] : null;

  return (
    <main className="bg-slate-50">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-20 text-white"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,#f59e0b_1px,transparent_1px)] bg-[length:28px_28px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Back */}
          <NavLink
            to="/matches/fixtures"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
          >
            <FaArrowLeft />
            Back to Fixtures
          </NavLink>

          {/* Stage */}
          <div className="mt-8 text-center">
            <span className="inline-flex rounded-full bg-amber-500 px-5 py-2 text-sm font-bold uppercase tracking-wider">
              {fixture.stage}
            </span>
          </div>

          {/* Teams */}
          <div className="mt-14 grid items-center gap-10 lg:grid-cols-3">
            {/* Team One */}
            <div className="text-center">
              <TeamLogo
                src={fixture.teamOne?.logo}
                alt={fixture.teamOne?.name}
              />
              <h2 className="mt-4 text-2xl font-black sm:mt-6 sm:text-4xl">
                {fixture.teamOne?.name}
              </h2>
            </div>

            {/* VS / Score */}
            <div className="text-center">
              {fixture.status === "Finished" || isLiveBroadcast ? (
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-amber-400 bg-white text-2xl font-black text-amber-500 shadow-2xl sm:h-28 sm:w-28 sm:text-3xl">
                  {fixture.scoreOne ?? 0} - {fixture.scoreTwo ?? 0}
                </div>
              ) : (
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-amber-400 bg-white text-2xl font-black text-amber-500 shadow-2xl sm:h-28 sm:w-28 sm:text-3xl">
                  VS
                </div>
              )}

              <span
                className={`mt-8 inline-flex items-center gap-2 rounded-full px-6 py-2 font-bold ${
                  isLiveBroadcast
                    ? "bg-red-600 text-white"
                    : fixture.status === "Finished"
                    ? "bg-blue-600 text-white"
                    : "bg-green-500 text-white"
                }`}
              >
                {isLiveBroadcast && (
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />
                )}
                {isLiveBroadcast ? "Live Now" : fixture.status || "Upcoming"}
              </span>
            </div>

            {/* Team Two */}
            <div className="text-center">
              <TeamLogo
                src={fixture.teamTwo?.logo}
                alt={fixture.teamTwo?.name}
              />
              <h2 className="mt-4 text-2xl font-black sm:mt-6 sm:text-4xl">
                {fixture.teamTwo?.name}
              </h2>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Match Information */}
      <section className="-mt-12 relative z-10">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid gap-6 rounded-3xl bg-white p-8 shadow-2xl md:grid-cols-2 lg:grid-cols-4"
          >
            <div className="flex items-center gap-4">
              <FaCalendarAlt className="text-2xl text-amber-500" />
              <div>
                <p className="text-sm text-slate-500">Date</p>
                <h3 className="font-bold">{fixture.date}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaClock className="text-2xl text-amber-500" />
              <div>
                <p className="text-sm text-slate-500">Kick Off</p>
                <h3 className="font-bold">{fixture.time || "3:00 PM"}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-2xl text-amber-500" />
              <div>
                <p className="text-sm text-slate-500">Venue</p>
                <h3 className="font-bold">{fixture.venue}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaTrophy className="text-2xl text-amber-500" />
              <div>
                <p className="text-sm text-slate-500">Competition</p>
                <h3 className="font-bold">Rashid Abdallah Supacup</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Stream / Replay Section */}
      {broadcastUrl && (
        <section className="pt-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${
                    isLiveBroadcast ? "bg-red-600" : "bg-slate-900 text-amber-400"
                  }`}
                >
                  <FaBroadcastTower />
                </span>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">
                    {isLiveBroadcast ? "Watch Live Broadcast" : "Full Match Replay"}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {isLiveBroadcast
                      ? "Live coverage from Rashid Abdallah Supacup"
                      : "Watch this saved match broadcast anytime"}
                  </p>
                </div>
              </div>

              {linkedStream && (
                <NavLink
                  to={`/live?watch=${linkedStream.id}`}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-amber-400 transition hover:bg-slate-800"
                >
                  Open in Live Hub
                </NavLink>
              )}
            </div>

            <StreamPlayer
              url={broadcastUrl}
              title={
                linkedStream?.title ||
                `${fixture.teamOne?.name} vs ${fixture.teamTwo?.name}`
              }
              thumbnail={linkedStream?.thumbnail}
              status={streamStatus}
              platform={linkedStream?.platform}
              autoEmbed={isLiveBroadcast}
              showFallbackBar={true}
            />
          </div>
        </section>
      )}

      {/* Countdown */}
      {fixture.status !== "Finished" && !isLiveBroadcast && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-3xl bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-center text-white shadow-xl sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-widest sm:text-lg">
                Match Starts In
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4 sm:gap-5">
                <div className="rounded-2xl bg-white/15 p-4 backdrop-blur sm:p-6">
                  <h2 className="text-3xl font-black sm:text-5xl">{timeLeft.days}</h2>
                  <p className="mt-1 text-xs uppercase tracking-wider sm:mt-2 sm:text-sm">Days</p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 backdrop-blur sm:p-6">
                  <h2 className="text-3xl font-black sm:text-5xl">{timeLeft.hours}</h2>
                  <p className="mt-1 text-xs uppercase tracking-wider sm:mt-2 sm:text-sm">Hours</p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 backdrop-blur sm:p-6">
                  <h2 className="text-3xl font-black sm:text-5xl">{timeLeft.minutes}</h2>
                  <p className="mt-1 text-xs uppercase tracking-wider sm:mt-2 sm:text-sm">Minutes</p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 backdrop-blur sm:p-6">
                  <h2 className="text-3xl font-black sm:text-5xl">{timeLeft.seconds}</h2>
                  <p className="mt-1 text-xs uppercase tracking-wider sm:mt-2 sm:text-sm">Seconds</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Preview */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-8 lg:grid-cols-2"
          >
            {/* Match Preview */}
            <div className="rounded-3xl bg-white p-10 shadow-lg">
              <h2 className="mb-6 text-3xl font-bold text-slate-900">
                Match Preview
              </h2>
              <p className="leading-9 text-slate-600">
                {fixture.preview || `${fixture.teamOne?.name} faces ${fixture.teamTwo?.name} in an exciting ${fixture.stage} encounter at ${fixture.venue}.`}
              </p>
            </div>

            {/* Quick Facts */}
            <div className="rounded-3xl bg-white p-10 shadow-lg">
              <h2 className="mb-6 text-3xl font-bold text-slate-900">
                Quick Facts
              </h2>

              <div className="space-y-5">
                <div className="flex justify-between border-b pb-4">
                  <span className="text-slate-500">Competition</span>
                  <span className="font-semibold">Rashid Abdallah Supacup</span>
                </div>
                <div className="flex justify-between border-b pb-4">
                  <span className="text-slate-500">Stage</span>
                  <span className="font-semibold">{fixture.stage}</span>
                </div>
                <div className="flex justify-between border-b pb-4">
                  <span className="text-slate-500">Status</span>
                  <span className="font-semibold text-green-600">{fixture.status || "Upcoming"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Venue</span>
                  <span className="font-semibold">{fixture.venue}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Match Navigation */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-slate-900">
            Match Navigation
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Previous */}
            {previousMatch && (
              <NavLink
                to={`/matches/${previousMatch.id}`}
                className="group rounded-3xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase text-slate-400">
                      Previous Match
                    </p>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {previousMatch.teamOne?.name}
                    </h3>
                    <p className="font-semibold text-amber-500">VS</p>
                    <h3 className="text-xl font-bold text-slate-900">
                      {previousMatch.teamTwo?.name}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl transition group-hover:bg-amber-500 group-hover:text-white">
                    ←
                  </div>
                </div>
              </NavLink>
            )}

            {/* Next */}
            {nextMatch && (
              <NavLink
                to={`/matches/${nextMatch.id}`}
                className="group rounded-3xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase text-slate-400">
                      Next Match
                    </p>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {nextMatch.teamOne?.name}
                    </h3>
                    <p className="font-semibold text-amber-500">VS</p>
                    <h3 className="text-xl font-bold text-slate-900">
                      {nextMatch.teamTwo?.name}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl text-amber-500 transition group-hover:bg-amber-500 group-hover:text-white">
                    →
                  </div>
                </div>
              </NavLink>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default MatchDetails;