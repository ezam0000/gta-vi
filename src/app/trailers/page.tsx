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
      <a href="https://www.rockstargames.com/VI/media" rel="noopener noreferrer">Watch at Rockstar</a>
    </article>
  );
}
