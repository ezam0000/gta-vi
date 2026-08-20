"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FAQ } from "@/lib/faq";
import { NAV } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";

function crumbsFor(path: string) {
  const crumbs = [{ name: "Home", href: "/" }];
  if (path === "/") return crumbs;

  const navHit = NAV.find((item) => item.href === path);
  if (navHit) {
    crumbs.push({ name: navHit.label, href: navHit.href });
    return crumbs;
  }

  if (path.startsWith("/faq/")) {
    const slug = path.slice("/faq/".length);
    const entry = FAQ.find((item) => item.slug === slug);
    crumbs.push({ name: "FAQ", href: "/faq" });
    crumbs.push({ name: entry?.title ?? "FAQ", href: path });
  }

  return crumbs;
}

export function Breadcrumbs() {
  const path = usePathname() || "/";
  const crumbs = crumbsFor(path);
  if (crumbs.length < 2) return null;

  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: crumb.name,
            item: base
              ? `${base}${crumb.href === "/" ? "" : crumb.href}`
              : crumb.href,
          })),
        }}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((crumb, i) => (
            <li key={crumb.href}>
              {i < crumbs.length - 1 ? (
                <Link href={crumb.href}>{crumb.name}</Link>
              ) : (
                <span aria-current="page">{crumb.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
