import { LAUNCH_DISPLAY } from "@/lib/site";

export type FaqEntry = {
  slug: string;
  title: string;
  question: string;
  answer: string;
};

export const FAQ: FaqEntry[] = [
  {
    slug: "release-date",
    title: "Launch date",
    question: "When does Grand Theft Auto VI come out?",
    answer: `Grand Theft Auto VI releases ${LAUNCH_DISPLAY} on PlayStation 5 and Xbox Series X|S. Rockstar posted that date on the Newswire. Check the release date page on this site for the short version.`,
  },
  {
    slug: "platforms",
    title: "Platforms",
    question: "What platforms is Grand Theft Auto VI on?",
    answer:
      "Launch platforms are PlayStation 5 and Xbox Series X|S. A PC date has not been named.",
  },
  {
    slug: "pc-release-date",
    title: "PC date",
    question: "When does Grand Theft Auto VI come out on PC?",
    answer:
      "Rockstar has not named a PC release date. Console launch is November 19, 2026.",
  },
  {
    slug: "editions",
    title: "Editions",
    question: "What editions does Grand Theft Auto VI have?",
    answer:
      "There is a Standard edition and an Ultimate edition for PlayStation 5 and Xbox Series X|S. This site does not sell the game. Buy links, when added, will go to official storefronts.",
  },
  {
    slug: "preload",
    title: "Preload",
    question: "When does Grand Theft Auto VI preload open?",
    answer:
      "Preload for preorders opens November 12, 2026. Confirm on the official store page for your platform.",
  },
  {
    slug: "map-size",
    title: "Map size",
    question: "How big is the Grand Theft Auto VI map?",
    answer:
      "Rockstar has not published a map size. This site does not cover leaks or datamines.",
  },
  {
    slug: "setting",
    title: "Setting",
    question: "Where is Grand Theft Auto VI set?",
    answer:
      "Rockstar has set the game in Vice City, in the state of Leonida. That is the official setting, not a different Grand Theft Auto game.",
  },
  {
    slug: "protagonists",
    title: "Protagonists",
    question: "Who are the Grand Theft Auto VI protagonists?",
    answer:
      "The announced protagonists are Lucia and Jason. This site does not publish character art.",
  },
  {
    slug: "price",
    title: "Price",
    question: "How much does Grand Theft Auto VI cost?",
    answer:
      "In the US, Standard is $79.99 and Ultimate is $99.99 on the PlayStation Store and Xbox Store. Your region may differ. This site does not sell the game. Use the editions page for store links.",
  },
  {
    slug: "system-requirements",
    title: "PC specs",
    question: "What are the Grand Theft Auto VI PC system requirements?",
    answer:
      "PC requirements are not published. A PC date has not been named.",
  },
];

export function faqBySlug(slug: string) {
  return FAQ.find((item) => item.slug === slug);
}
