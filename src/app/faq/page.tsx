import Link from "next/link";
import { FAQ } from "@/lib/faq";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "FAQ",
  "Short answers about Grand Theft Auto VI launch date, platforms, editions, and what is not announced.",
  "/faq",
);

export default function FaqIndexPage() {
  return (
    <article className="page">
      <h1>FAQ</h1>
      <ul className="faq-list">
        {FAQ.map((item) => (
          <li key={item.slug}>
            <Link href={`/faq/${item.slug}`}>{item.question}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
