import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Wallpapers",
  "Original wallpaper plates. No Rockstar screenshots, key art, or logos.",
  "/wallpapers",
);

export default function WallpapersPage() {
  return (
    <article className="page">
      <h1>Wallpapers</h1>
      <p>
        Original plates only. No Rockstar screenshots, key art, or logos. Ken
        Burns motion waits until identically framed background and foreground
        plates are in the asset slots.
      </p>
    </article>
  );
}
