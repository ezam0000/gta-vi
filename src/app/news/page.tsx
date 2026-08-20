import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "News",
  "Short notes on official Grand Theft Auto VI announcements, with source links.",
  "/news",
);

export default function NewsPage() {
  return (
    <article className="page">
      <h1>News</h1>
      <p>
        Short notes on official announcements. No rumor roundups. When Rockstar
        posts a date, edition, or trailer, it lands here with a source link.
      </p>
    </article>
  );
}
