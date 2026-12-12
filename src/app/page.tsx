import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <Image
          src="/images/old-people-mask-getaway.png"
          alt="Two characters wearing old-person masks head toward a getaway car"
          fill
          priority
          sizes="100vw"
          className="home-hero__image"
        />
        <div className="home-hero__copy">
          <h1>Get lost<br />on purpose</h1>
          <Link href="/discover" className="text-action">Get a challenge</Link>
        </div>
      </section>
      <section className="home-grid" aria-label="Explore The Detour">
        <Link href="/discover" className="home-grid__item">
          <Image src="/images/vice-city-after-dark.png" alt="" fill sizes="(min-width: 800px) 33vw, 100vw" className="home-grid__image" />
          <div className="home-grid__copy"><h2>Vice City after dark</h2><p>Photograph the same street by day and after dark.</p></div>
        </Link>
        <Link href="/gear" className="home-grid__item">
          <Image src="/images/console-storage-night.png" alt="" fill sizes="(min-width: 800px) 33vw, 100vw" className="home-grid__image" />
          <div className="home-grid__copy"><h2>Console storage</h2><p>PS5 takes compatible M.2 drives. Xbox uses expansion cards.</p></div>
        </Link>
        <Link href="/wallpapers" className="home-grid__item">
          <Image src="/images/leonida-keys-dusk.png" alt="" fill sizes="(min-width: 800px) 33vw, 100vw" className="home-grid__image" />
          <div className="home-grid__copy"><h2>Official wallpapers</h2><p>Browse Rockstar&apos;s current downloads.</p></div>
        </Link>
      </section>
    </>
  );
}
