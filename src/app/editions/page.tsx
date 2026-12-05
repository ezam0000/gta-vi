import { EditionsTable } from "@/components/editions-table";
import { pageMeta } from "@/lib/metadata";
import { STORES } from "@/lib/editions";

export const metadata = pageMeta(
  "Editions",
  "Grand Theft Auto VI Standard is $79.99 US and Ultimate is $99.99 US. This site does not sell the game.",
  "/editions",
);

export default function EditionsPage() {
  return (
    <article className="page page--wide">
      <h1>Choose your edition</h1>
      <p>
        Those are US digital prices on PlayStation Store and Xbox Store. This
        site does not sell the game. Check the current price at the store before buying.
      </p>
      <EditionsTable />
      <p>
        Full platform notes are on{" "}
        <a href={STORES.support} rel="noopener noreferrer">
          Rockstar Support
        </a>
        .
      </p>
    </article>
  );
}
