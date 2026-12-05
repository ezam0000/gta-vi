import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/metadata";
import { LAUNCH_DISPLAY } from "@/lib/site";

export const metadata = pageMeta(
  "Release date",
  `Grand Theft Auto VI launched ${LAUNCH_DISPLAY} on PlayStation 5 and Xbox Series X|S.`,
  "/release-date",
);

export default function ReleaseDatePage() {
  return (
    <article className="page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: "Grand Theft Auto VI",
          datePublished: "2026-11-19",
          gamePlatform: ["PlayStation 5", "Xbox Series X", "Xbox Series S"],
          publisher: { "@type": "Organization", name: "Rockstar Games" },
        }}
      />
      <h1>Grand Theft Auto VI is out</h1>
      <p>
        Rockstar launched the game for PlayStation 5 and Xbox Series X|S on{" "}
        {LAUNCH_DISPLAY}.
      </p>
      <p>
        PC does not have a date. Use the{" "}
        <Link href="/pc-release-date">PC release date</Link> page for that split.
      </p>
      <p>
        Source:{" "}
        <a href="https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available" rel="noopener noreferrer">
          Rockstar launch announcement
        </a>
        .
      </p>
    </article>
  );
}
