import Image from "next/image";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "Gear",
  "PS5 and Xbox Series X|S gear picks for Grand Theft Auto VI, with direct Amazon links.",
  "/gear",
);

function amazonSearch(query: string) {
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", query);
  const tag = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

const products = [
  {
    name: "PULSE Elite headset",
    detail: "PS5 audio with PlayStation Link",
    image: "/images/pulse-elite-vice-city-mobile.png",
    query: "PlayStation PULSE Elite wireless headset PS5 CFI-ZWH2",
  },
  {
    name: "Xbox Wireless Headset",
    detail: "Wireless audio for Series X|S",
    image: "/images/xbox-headset-night.png",
    query: "Xbox Wireless Headset 2024 Series X S black",
  },
  {
    name: "Samsung 990 PRO 2 TB",
    detail: "PS5 M.2 storage with heatsink",
    image: "/images/samsung-990-pro-night.png",
    query: "Samsung 990 PRO 2TB with heatsink PS5 MZ-V9P2T0CW",
  },
  {
    name: "Seagate expansion card 2 TB",
    detail: "Play Xbox Series X|S games from the card",
    image: "/images/seagate-expansion-night.png",
    query: "Seagate 2TB Storage Expansion Card Xbox Series X S STJR2000400",
  },
  {
    name: "DualSense controller",
    detail: "An extra official PS5 controller",
    image: "/images/console-storage-night.png",
    query: "PlayStation DualSense wireless controller PS5 white",
  },
  {
    name: "Xbox Wireless Controller",
    detail: "An extra Series X|S controller",
    image: "/images/xbox-controller-night.png",
    query: "Xbox Wireless Controller Carbon Black Series X S",
  },
];

export default function GearPage() {
  const affiliate = Boolean(process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG);

  return (
    <article className="page page--wide shop-page">
      <h1>Gear that works</h1>
      {affiliate ? <p className="affiliate-note">As an Amazon Associate I earn from qualifying purchases.</p> : null}
      <div className="shop-grid">
        {products.map((product) => (
          <section className="shop-card" key={product.name}>
            <Image src={product.image} alt="" fill sizes="(min-width: 1050px) 33vw, (min-width: 800px) 50vw, 100vw" className="shop-card__image" />
            <div className="shop-card__copy">
              <h2>{product.name}</h2>
              <p>{product.detail}</p>
              <a href={amazonSearch(product.query)} rel="sponsored nofollow noopener noreferrer" aria-label={`Show ${product.name} on Amazon`}>Show on Amazon</a>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
