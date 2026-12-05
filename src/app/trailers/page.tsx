import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Trailers",
  "Watch official Grand Theft Auto VI videos on Rockstar's site.",
  "/trailers",
);

export default function TrailersPage() {
  return (
    <article className="page">
      <h1>Official trailers</h1>
      <p>Watch the launch trailer, extended look, and character clips at Rockstar.</p>
      <a href="https://www.rockstargames.com/VI/media" rel="noopener noreferrer">Official videos</a>
    </article>
  );
}
