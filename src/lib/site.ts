export const SITE_NAME = "The Detour";

export const LAUNCH_ISO = "2026-11-19T00:00:00.000Z";
export const LAUNCH_DISPLAY = "November 19, 2026";

export const NAV = [
  { href: "/discover", label: "The Hunt" },
  { href: "/gear", label: "Gear" },
  { href: "/wallpapers", label: "Wallpapers" },
  { href: "/news", label: "News" },
  { href: "/faq", label: "Answers" },
] as const;

export const STORES_HREF = "/discover";
export const STORES_LABEL = "Get a challenge";

export const NEWSWIRE =
  "https://www.rockstargames.com/newswire";

export const DISCLAIMER =
  "Not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. All trademarks are the property of their respective owners.";

export const ART_DISCLAIMER =
  "Artwork on this site is independently created. It is not official Grand Theft Auto VI material and does not appear in the game.";

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}
