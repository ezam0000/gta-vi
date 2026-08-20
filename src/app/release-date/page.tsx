import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/metadata";
import { LAUNCH_DISPLAY, NEWSWIRE } from "@/lib/site";

export const metadata = pageMeta(
  "Release date",
  `Grand Theft Auto VI releases ${LAUNCH_DISPLAY} on PlayStation 5 and Xbox Series X|S.`,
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
      <h1>Grand Theft Auto VI releases November 19, 2026</h1>
      <p>
        Rockstar set launch for PlayStation 5 and Xbox Series X|S on{" "}
        {LAUNCH_DISPLAY}. That is the date this page is for.
      </p>
      <p>
        PC does not have a date. Use the{" "}
        <Link href="/pc-release-date">PC release date</Link> page for that split.
      </p>
      <p>
        Preload for preorders opens November 12, 2026. Confirm on the store page
        for your platform.
      </p>
      <p>
        Source:{" "}
        <a href={NEWSWIRE} rel="noopener noreferrer">
          Rockstar Newswire
        </a>
        .
      </p>
    </article>
  );
}
