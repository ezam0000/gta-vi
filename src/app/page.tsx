import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <Image
          src="/images/masked-hosts-airboat.png"
          alt="Two masked characters pushing an airboat through a muddy swamp"
          fill
          priority
          sizes="100vw"
          className="home-hero__image"
        />
        <div className="home-hero__copy">
          <h1>Get lost<br />on purpose</h1>
          <p>Grand Theft Auto VI is out. We make the detours worth taking.</p>
          <Link href="/discover" className="text-action">Get a challenge</Link>
        </div>
      </section>
      <section className="home-grid" aria-label="Explore The Detour">
        <Link href="/discover" className="home-grid__item">
          <h2>The Hunt</h2>
          <p>Small missions for players who want to see what they missed.</p>
        </Link>
        <Link href="/gear" className="home-grid__item">
          <h2>Gear that works</h2>
          <p>Storage and controllers for the consoles you actually play on.</p>
        </Link>
        <Link href="/wallpapers" className="home-grid__item">
          <h2>Wallpapers</h2>
          <p>Downloads will appear here after reference and rights review.</p>
        </Link>
      </section>
    </>
  );
}
