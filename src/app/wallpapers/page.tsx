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
      <p>Every wallpaper is checked beside its exact in-game reference before you can download it. Downloads will appear after approval.</p>
      <a href="https://www.rockstargames.com/VI/media" rel="noopener noreferrer">Browse official wallpapers at Rockstar</a>
    </article>
  );
}
