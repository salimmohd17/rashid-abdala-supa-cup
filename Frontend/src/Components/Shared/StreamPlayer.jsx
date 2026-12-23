import { useEffect, useRef, useState } from "react";
import {
  FaBroadcastTower,
  FaCompress,
  FaExpand,
  FaExpandAlt,
  FaExternalLinkAlt,
  FaFacebook,
  FaPlay,
  FaYoutube,
} from "react-icons/fa";

import { parseStreamUrl } from "../../utils/streamUrl";

const platformConfig = {
  youtube: {
    label: "YouTube",
    icon: FaYoutube,
    badgeClass: "bg-red-600 text-white",
    buttonClass: "bg-red-600 hover:bg-red-700 text-white",
  },
  facebook: {
    label: "Facebook",
    icon: FaFacebook,
    badgeClass: "bg-blue-600 text-white",
    buttonClass: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  other: {
    label: "Stream",
    icon: FaBroadcastTower,
    badgeClass: "bg-slate-700 text-white",
    buttonClass: "bg-amber-500 hover:bg-amber-600 text-slate-950",
  },
};

export const StreamPlayer = ({
  url,
  title = "Rashid Abdallah Supacup Broadcast",
  thumbnail,
  status = "Recorded",
  platform: platformHint,
  autoEmbed = true,
  autoplay = false,
  showFallbackBar = true,
  defaultAspect = "landscape",
  className = "",
}) => {
  const fullscreenRef = useRef(null);
  const containerRef = useRef(null);
  const [startedUrl, setStartedUrl] = useState(null);
  const [aspectMode, setAspectMode] = useState(defaultAspect);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isPlaying = autoEmbed || (Boolean(url) && startedUrl === url);

  // Track browser fullscreen state (works with button & Esc key)
  useEffect(() => {
    const handleFullscreenChange = () => {
      const activeEl =
        document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(Boolean(activeEl && activeEl === fullscreenRef.current));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  const toggleFullscreen = async () => {
    const el = fullscreenRef.current;
    if (!el) return;

    try {
      const activeEl =
        document.fullscreenElement || document.webkitFullscreenElement;
      if (activeEl) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } catch {
      // Fallback: browser refused fullscreen (e.g. restricted environment)
    }
  };

  // Measure the actual container dimensions so Facebook's video plugin
  // renders at the exact width & height (prevents cropping/zoomed framing).
  // Skip updates during fullscreen so the video never reloads/restarts.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateSize = () => {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        return;
      }

      const rect = el.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      if (nextW < 100 || nextH < 100) return;

      setFrameSize((prev) => {
        if (
          Math.abs(prev.width - nextW) < 24 &&
          Math.abs(prev.height - nextH) < 24
        ) {
          return prev;
        }
        return { width: nextW, height: nextH };
      });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);

    return () => observer.disconnect();
  }, [aspectMode]);

  const parsed = parseStreamUrl(url, {
    autoplay: autoplay || (!autoEmbed && isPlaying),
    width: frameSize.width || undefined,
    height: frameSize.height || undefined,
  });

  const effectivePlatform =
    parsed.platform !== "none" ? parsed.platform : platformHint || "other";
  const config = platformConfig[effectivePlatform] || platformConfig.other;
  const PlatformIcon = config.icon;

  const isLive = status === "Live";
  const isScheduled = status === "Scheduled" || status === "Upcoming";
  const isFacebookVideo = effectivePlatform === "facebook" && !parsed.isPost;
  const poster =
    thumbnail || parsed.thumbnail || "/images/heroes/matches.jpg";

  const frameClass = isFullscreen
    ? "h-full w-full"
    : isFacebookVideo && aspectMode === "portrait"
    ? "mx-auto aspect-[9/16] w-full max-w-[380px] sm:max-w-[420px]"
    : parsed.isPost
    ? "mx-auto min-h-[520px] w-full max-w-[580px]"
    : "aspect-video w-full";

  // No URL available yet (Scheduled or awaiting link)
  if (!parsed.embedUrl) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 ${className}`}
      >
        <img
          src={poster}
          alt={title}
          onError={(e) => {
            e.currentTarget.src = "/images/heroes/matches.jpg";
          }}
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
            <FaBroadcastTower className="text-2xl" />
          </div>
          <span
            className={`mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${config.badgeClass}`}
          >
            <PlatformIcon /> {config.label}
          </span>
          <h4 className="max-w-lg text-lg font-bold text-white sm:text-xl">
            {isScheduled
              ? "Broadcast Link Coming Soon"
              : "Stream Unavailable Right Now"}
          </h4>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            {isScheduled
              ? `This broadcast will stream live on ${config.label}. Check back at kickoff time.`
              : "Please check back shortly or follow our official YouTube and Facebook pages."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div
        ref={fullscreenRef}
        className={`relative w-full bg-black shadow-2xl ${
          isFullscreen
            ? "flex h-screen w-screen items-center justify-center rounded-none"
            : "rounded-2xl"
        }`}
      >
        {/* Floating Exit Fullscreen button when active */}
        {isFullscreen && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Exit fullscreen"
            className="absolute right-4 top-4 z-50 inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-amber-500 hover:text-slate-950"
          >
            <FaCompress />
            Exit Fullscreen
          </button>
        )}

        <div
          ref={containerRef}
          className={`relative overflow-hidden ${
            isFullscreen ? "" : "rounded-2xl"
          } ${frameClass}`}
        >
          {/* Top Overlay Badges (visible on thumbnail preview) */}
          {!isPlaying && (
            <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isLive ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    Live Now
                  </span>
                ) : isScheduled ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg">
                    Upcoming
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 backdrop-blur">
                    Replay
                  </span>
                )}
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-lg ${config.badgeClass}`}
              >
                <PlatformIcon /> {config.label}
              </span>
            </div>
          )}

          {!isPlaying ? (
            <button
              type="button"
              onClick={() => setStartedUrl(url)}
              aria-label={`Play ${title}`}
              className="group relative block h-full w-full cursor-pointer text-left"
            >
              <img
                src={poster}
                alt={title}
                onError={(e) => {
                  e.currentTarget.src = "/images/heroes/matches.jpg";
                }}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className={`flex h-20 w-20 items-center justify-center rounded-full shadow-2xl transition duration-300 group-hover:scale-110 ${
                    isLive
                      ? "bg-red-600 text-white"
                      : "bg-amber-500 text-slate-950"
                  }`}
                >
                  <FaPlay className="ml-1 text-2xl" />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-sm font-semibold text-amber-300">
                  {isLive ? "Click to watch live" : "Click to watch replay"}
                </p>
                <h4 className="mt-1 line-clamp-1 text-lg font-bold">{title}</h4>
              </div>
            </button>
          ) : effectivePlatform === "facebook" && frameSize.width === 0 ? (
            <div className="flex h-full w-full items-center justify-center bg-black text-xs text-slate-400">
              Loading Facebook player...
            </div>
          ) : (
            <iframe
              key={`${parsed.embedUrl}-${aspectMode}`}
              src={parsed.embedUrl}
              title={title}
              width={isFullscreen ? "100%" : frameSize.width || undefined}
              height={isFullscreen ? "100%" : frameSize.height || undefined}
              className={`block h-full w-full border-0 ${
                parsed.isPost ? "bg-white" : "bg-black"
              }`}
              allow="fullscreen; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              scrolling={parsed.isPost ? "yes" : "no"}
              loading="lazy"
            />
          )}
        </div>
      </div>

      {/* Helpful fallback, fullscreen & framing bar */}
      {showFallbackBar && parsed.watchUrl && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 shadow-sm">
          <div className="flex items-center gap-2">
            <PlatformIcon
              className={
                effectivePlatform === "youtube"
                  ? "text-base text-red-600"
                  : effectivePlatform === "facebook"
                  ? "text-base text-blue-600"
                  : "text-base text-amber-500"
              }
            />
            <span>
              Streaming via <strong>{config.label}</strong>
              {effectivePlatform === "facebook"
                ? " — use Fullscreen below if Facebook's button is blocked."
                : "."}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isPlaying && (
              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-900 px-3 py-1.5 font-semibold text-white transition hover:bg-slate-800"
              >
                {isFullscreen ? (
                  <>
                    <FaCompress className="text-[10px]" />
                    Exit Fullscreen
                  </>
                ) : (
                  <>
                    <FaExpand className="text-[10px]" />
                    Fullscreen
                  </>
                )}
              </button>
            )}

            {isFacebookVideo && (
              <button
                type="button"
                onClick={() =>
                  setAspectMode((prev) =>
                    prev === "landscape" ? "portrait" : "landscape"
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 transition hover:bg-slate-200"
              >
                <FaExpandAlt className="text-[10px]" />
                {aspectMode === "landscape" ? "Portrait / Reel" : "Wide 16:9"}
              </button>
            )}

            <a
              href={parsed.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${config.buttonClass}`}
            >
              Watch on {config.label}
              <FaExternalLinkAlt className="text-[10px]" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default StreamPlayer;
