import Image from "next/image";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Gear",
  "Practical storage and controller guidance for playing Grand Theft Auto VI on PS5 and Xbox Series X|S.",
  "/gear",
);

function amazonSearch(query: string) {
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", query);
  const tag = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

export default function GearPage() {
  const affiliate = Boolean(process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG);

  return (
    <article className="page page--wide">
      <h1>Gear that works</h1>
      <p>Match the accessory to your console before you buy. The two storage systems are different.</p>
      {affiliate ? <p className="affiliate-note">As an Amazon Associate I earn from qualifying purchases.</p> : null}
      <section className="gear-feature">
        <Image src="/images/pulse-elite-vice-city.png" alt="PULSE Elite style headset beside a neon-lit Vice City window" fill sizes="(min-width: 1100px) 1100px, 100vw" className="gear-feature__image gear-feature__image--desktop" />
        <Image src="/images/pulse-elite-vice-city-mobile.png" alt="" fill sizes="(max-width: 700px) 100vw, 1px" className="gear-feature__image gear-feature__image--mobile" />
        <div className="gear-feature__copy">
          <h2>Hear the city</h2>
          <p>PULSE Elite for PS5. Check the model and seller before ordering.</p>
          <a href={amazonSearch("PlayStation PULSE Elite wireless headset PS5")} rel="sponsored nofollow noopener noreferrer">Find PULSE Elite on Amazon</a>
        </div>
      </section>
      <div className="gear-list">
        <section>
          <h2>PS5 storage</h2>
          <p>A compatible M.2 NVMe SSD can hold and run PS5 games. Check the drive and heatsink dimensions against <a href="https://www.playstation.com/en-us/support/hardware/ps5-install-m2-ssd/" rel="noopener noreferrer">PlayStation&apos;s requirements</a>. A USB drive can store PS5 games but cannot launch them directly.</p>
          <a href={amazonSearch("PS5 compatible Gen4 M.2 SSD with heatsink")} rel="sponsored nofollow noopener noreferrer">Browse PS5 M.2 drives on Amazon</a>
        </section>
        <section>
          <h2>Xbox storage</h2>
          <p>Use a Series X|S expansion card when you want added storage that runs optimized games. <a href="https://www.xbox.com/en-US/accessories/hard-drives/seagate-expansion-card" rel="noopener noreferrer">Xbox explains the expansion card</a>.</p>
          <a href={amazonSearch("Xbox Series X S storage expansion card")} rel="sponsored nofollow noopener noreferrer">Browse Xbox expansion cards on Amazon</a>
        </section>
        <section>
          <h2>Second controller</h2>
          <p>Choose the controller made for your console. Check the seller and exact model before ordering.</p>
          <div className="gear-links">
            <a href={amazonSearch("DualSense wireless controller PS5")} rel="sponsored nofollow noopener noreferrer">Browse PS5 controllers on Amazon</a>
            <a href={amazonSearch("Xbox wireless controller Series X S")} rel="sponsored nofollow noopener noreferrer">Browse Xbox controllers on Amazon</a>
          </div>
        </section>
      </div>
    </article>
  );
}
