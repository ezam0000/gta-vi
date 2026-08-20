"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { NAV, SITE_NAME, STORES_HREF, STORES_LABEL } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link href="/" className="site-header__mark">
          {SITE_NAME}
        </Link>
        <nav className="site-header__desktop" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="site-header__link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={STORES_HREF} className="site-header__cta">
          {STORES_LABEL}
        </Link>
        <button
          type="button"
          className="site-header__menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} />
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="site-header__drawer" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-header__drawer-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={STORES_HREF}
            className="site-header__cta site-header__cta--block"
            onClick={() => setOpen(false)}
          >
            {STORES_LABEL}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
