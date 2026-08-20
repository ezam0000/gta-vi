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
      <h1>Standard is $79.99. Ultimate is $99.99.</h1>
      <p>
        Those are US digital prices on PlayStation Store and Xbox Store. This
        site does not sell the game. Links go to official storefronts. Amazon is
        a search link until a product page is locked.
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
