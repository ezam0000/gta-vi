import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Editions",
  "Grand Theft Auto VI Standard and Ultimate editions. This site does not sell the game.",
  "/editions",
);

export default function EditionsPage() {
  return (
    <article className="page">
      <h1>Standard and Ultimate</h1>
      <p>
        Grand Theft Auto VI has a Standard edition and an Ultimate edition for
        PlayStation 5 and Xbox Series X|S. This site does not sell the game.
        When buy links are added, they will go to official storefronts only.
      </p>
    </article>
  );
}
