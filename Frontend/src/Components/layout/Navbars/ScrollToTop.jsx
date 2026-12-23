import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const prevPathname = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    if (hash) return;

    const isBareMatchesRedirect =
      (prevPathname === "/matches" || prevPathname === "/matches/") &&
      pathname === "/matches/fixtures";

    const stayedInsideMatches =
      !isBareMatchesRedirect &&
      prevPathname.startsWith("/matches/") &&
      pathname.startsWith("/matches/");

    if (stayedInsideMatches) {
      const anchor = document.getElementById("matches-content");
      if (anchor) {
        anchor.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};
