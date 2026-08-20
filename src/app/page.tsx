import Link from "next/link";
import { AssetSlot } from "@/components/asset-slot";
import { Countdown } from "@/components/countdown";
import { STORES_HREF, STORES_LABEL } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="hero">
      <AssetSlot
        slug="home-hero"
        width={1920}
        height={1080}
        className="hero__slot"
      />
      <div className="hero__copy">
        <p className="hero__kicker">Coming November 19, 2026</p>
        <h1>Grand Theft Auto VI</h1>
        <p className="hero__lede">
          A fan site for dates, editions, trailers, and official news. Not
          affiliated with Rockstar.
        </p>
        <Link href={STORES_HREF} className="hero__cta">
          {STORES_LABEL}
        </Link>
        <Countdown />
      </div>
    </section>
  );
}
