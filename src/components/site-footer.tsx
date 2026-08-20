import { NewsletterForm } from "@/components/newsletter-form";
import { ART_DISCLAIMER, DISCLAIMER, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <p className="site-footer__brand">{SITE_NAME}</p>
        <NewsletterForm />
      </div>
      <p className="site-footer__disclaimer">{DISCLAIMER}</p>
      <p className="site-footer__disclaimer">{ART_DISCLAIMER}</p>
    </footer>
  );
}
