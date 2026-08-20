export const EDITIONS = {
  standard: {
    name: "Standard",
    price: "$79.99",
  },
  ultimate: {
    name: "Ultimate",
    price: "$99.99",
  },
} as const;

export const PRICE_NOTE =
  "US digital prices from the PlayStation Store and Xbox Store. Your region may differ. Confirm on the store you buy from.";

export const ROWS: { label: string; standard: string; ultimate: string }[] = [
  { label: "The game", standard: "Yes", ultimate: "Yes" },
  {
    label: "PlayStation 5 and Xbox Series X|S",
    standard: "Yes",
    ultimate: "Yes",
  },
  { label: "PC", standard: "No", ultimate: "No" },
  {
    label: "Ultimate Edition Upgrade",
    standard: "Sold separate",
    ultimate: "Included",
  },
  {
    label: "Physical copy",
    standard: "Yes",
    ultimate: "Digital only",
  },
  {
    label: "Vintage Vice City Pack and one month of GTA+",
    standard: "If bought before Nov 20, 2026",
    ultimate: "If bought before Nov 20, 2026",
  },
];

export const STORES = {
  psStandard:
    "https://store.playstation.com/en-us/product/EP1004-PPSA01547_00-GTAVISTANDARD001",
  psUltimate:
    "https://store.playstation.com/en-us/product/EP1004-PPSA01547_00-GTAVIULTIMATE001",
  xboxStandard:
    "https://www.xbox.com/en-us/games/store/grand-theft-auto-vi/9nl3wwnzlzzn",
  xboxUltimate:
    "https://www.xbox.com/en-US/games/store/grand-theft-auto-vi-ultimate-edition/9NNZSNHLR63L",
  xboxUpgrade:
    "https://www.xbox.com/en-US/games/store/grand-theft-auto-vi-ultimate-edition-upgrade/9pn4llbr8rch",
  support:
    "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
} as const;

export function amazonSearchHref() {
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", "Grand Theft Auto VI");
  const tag = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}
