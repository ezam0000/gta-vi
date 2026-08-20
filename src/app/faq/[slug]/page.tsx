import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { FAQ, faqBySlug } from "@/lib/faq";
import { pageMeta } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FAQ.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const entry = faqBySlug(slug);
  if (!entry) return {};
  return pageMeta(entry.title, entry.answer, `/faq/${entry.slug}`);
}

export default async function FaqPage({ params }: Props) {
  const { slug } = await params;
  const entry = faqBySlug(slug);
  if (!entry) notFound();

  return (
    <article className="page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: entry.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: entry.answer,
              },
            },
          ],
        }}
      />
      <h1>{entry.question}</h1>
      <p>{entry.answer}</p>
    </article>
  );
}
