import { ChallengeMachine } from "@/components/challenge-machine";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "The Hunt",
  "A set of player challenges for exploring Grand Theft Auto VI at your own pace.",
  "/discover",
);

export default function DiscoverPage() {
  return (
    <article className="page page--wide">
      <h1>The Hunt</h1>
      <p>Go somewhere. Notice something. Make the trip your own.</p>
      <ChallengeMachine />
      <p>Keep your best shot. Community submissions are coming after the account and moderation system is ready.</p>
    </article>
  );
}
