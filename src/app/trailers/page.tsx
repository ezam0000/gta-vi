import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Trailers",
  "Official Grand Theft Auto VI trailers. Links to Rockstar-hosted players only.",
  "/trailers",
);

export default function TrailersPage() {
  return (
    <article className="page">
      <h1>Official trailers</h1>
      <p>
        Links to Rockstar-hosted trailers only. No ripped files, no leaks, no
        unofficial uploads. This page will point at the official YouTube and
        rockstargames.com players when the list is complete.
      </p>
    </article>
  );
}
