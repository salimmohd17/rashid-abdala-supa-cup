/**
 * Utility helpers for detecting and converting YouTube and Facebook
 * live stream or video URLs into embeddable player URLs.
 */

export const extractYouTubeId = (url = "") => {
  if (!url) return null;
  const trimmed = url.trim();

  // Already a bare 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match && match[1]) return match[1];
  }

  return null;
};

export const isFacebookUrl = (url = "") => {
  if (!url) return false;
  return /(?:facebook\.com|fb\.watch|fb\.com)/i.test(url.trim());
};

export const isFacebookPostUrl = (url = "") => {
  if (!url) return false;
  return /\/(?:posts|permalink|groups\/[^/]+\/posts)\//i.test(url.trim());
};

export const normalizeFacebookUrl = (rawUrl = "") => {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    // Normalize mobile/web subdomains to canonical www.facebook.com for embeds
    if (/^(?:web|m|mbasic|touch)\.facebook\.com$/i.test(parsed.hostname)) {
      parsed.hostname = "www.facebook.com";
    }
    parsed.searchParams.delete("_rdc");
    parsed.searchParams.delete("_rdr");
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return trimmed
      .replace(/^(https?:\/\/)(?:web|m|mbasic|touch)\.facebook\.com/i, "$1www.facebook.com")
      .replace(/#.*$/, "");
  }
};

export const isYouTubeUrl = (url = "") => {
  if (!url) return false;
  return /(?:youtube\.com|youtu\.be|youtube-nocookie\.com)/i.test(url.trim());
};

export const getYouTubeThumbnail = (url = "") => {
  const id = extractYouTubeId(url);
  if (!id) return null;
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
};

/**
 * Given any YouTube or Facebook link (watch, live, share, short, embed),
 * returns normalized metadata for rendering and fallback links.
 */
export const parseStreamUrl = (rawUrl = "", options = {}) => {
  const { autoplay = false, width, height } = options;
  const url = (rawUrl || "").trim();

  if (!url) {
    return {
      platform: "none",
      platformLabel: "TBA",
      embedUrl: "",
      watchUrl: "",
      videoId: null,
      thumbnail: null,
    };
  }

  // YouTube
  const ytId = extractYouTubeId(url);
  if (ytId || isYouTubeUrl(url)) {
    const baseEmbed = ytId
      ? `https://www.youtube.com/embed/${ytId}`
      : url;

    const params = new URLSearchParams();
    params.set("rel", "0");
    params.set("modestbranding", "1");
    if (autoplay) {
      params.set("autoplay", "1");
    }

    const embedUrl = ytId
      ? `${baseEmbed}?${params.toString()}`
      : url;

    return {
      platform: "youtube",
      platformLabel: "YouTube",
      embedUrl,
      watchUrl: ytId ? `https://www.youtube.com/watch?v=${ytId}` : url,
      videoId: ytId,
      thumbnail: ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : null,
    };
  }

  // Facebook
  if (isFacebookUrl(url)) {
    let targetHref = url;

    // If someone pasted a Facebook plugin embed URL already, extract its href param
    if (
      url.includes("facebook.com/plugins/video.php") ||
      url.includes("facebook.com/plugins/post.php")
    ) {
      try {
        const parsed = new URL(url);
        const innerHref = parsed.searchParams.get("href");
        if (innerHref) targetHref = innerHref;
      } catch {
        // Keep original url if URL constructor fails
      }
    }

    targetHref = normalizeFacebookUrl(targetHref);
    const isPost = isFacebookPostUrl(targetHref);

    const params = new URLSearchParams();
    params.set("href", targetHref);

    if (isPost) {
      params.set("show_text", "true");
      params.set("width", String(width ? Math.min(750, Math.max(350, Math.round(width))) : 560));
    } else {
      params.set("show_text", "false");
      if (width) {
        params.set("width", String(Math.max(220, Math.round(width))));
      }
      if (height) {
        params.set("height", String(Math.max(180, Math.round(height))));
      }
      params.set("t", "0");
      if (autoplay) {
        params.set("autoplay", "1");
      }
    }

    const pluginEndpoint = isPost
      ? "https://www.facebook.com/plugins/post.php"
      : "https://www.facebook.com/plugins/video.php";

    return {
      platform: "facebook",
      platformLabel: isPost ? "Facebook Post" : "Facebook",
      embedUrl: `${pluginEndpoint}?${params.toString()}`,
      watchUrl: targetHref,
      videoId: null,
      thumbnail: null,
      isPost,
    };
  }

  // Fallback for any other embeddable URL
  return {
    platform: "other",
    platformLabel: "Video",
    embedUrl: url,
    watchUrl: url,
    videoId: null,
    thumbnail: null,
  };
};
