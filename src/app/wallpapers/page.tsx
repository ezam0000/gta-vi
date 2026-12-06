import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Wallpapers",
  "The Detour wallpaper collection. Downloads appear after reference, rights, and owner review.",
  "/wallpapers",
);

export default function WallpapersPage() {
  return (
    <article className="page">
      <h1>Wallpapers</h1>
      <p>Our downloads are awaiting reference review and approval.</p>
      <a href="https://www.rockstargames.com/VI/media" rel="noopener noreferrer">Rockstar wallpapers</a>
    </article>
  );
}
