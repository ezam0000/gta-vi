import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "News",
  "Verified Grand Theft Auto VI updates from Rockstar, with source links.",
  "/news",
);

export default function NewsPage() {
  return (
    <article className="page">
      <h1>News</h1>
      <p>Grand Theft Auto VI launched November 19, 2026 on PS5 and Xbox Series X|S.</p>
      <a href="https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available" rel="noopener noreferrer">Read Rockstar&apos;s launch announcement</a>
      <p>For new updates, use the official Newswire.</p>
      <a href="https://www.rockstargames.com/newswire?tag=vi" rel="noopener noreferrer">Rockstar Newswire</a>
    </article>
  );
}
