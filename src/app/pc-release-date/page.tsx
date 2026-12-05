import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { LAUNCH_DISPLAY } from "@/lib/site";

export const metadata = pageMeta(
  "PC release date",
  "Grand Theft Auto VI has no announced PC release date. The game is out on PS5 and Xbox Series X|S.",
  "/pc-release-date",
);

export default function PcReleaseDatePage() {
  return (
    <article className="page">
      <h1>PC release date is not announced</h1>
      <p>
        Grand Theft Auto VI launched on PlayStation 5 and Xbox Series X|S on{" "}
        {LAUNCH_DISPLAY}. Rockstar has not named a PC date.
      </p>
      <p>
        When a PC date lands, this page will change. Console date stays on{" "}
        <Link href="/release-date">release date</Link>.
      </p>
    </article>
  );
}
