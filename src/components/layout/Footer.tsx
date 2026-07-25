import { siteConfig } from "@/config";
import { navLinks } from "@/config/homepage";
import { openWhatsApp } from "@/lib/whatsapp";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="section-dark border-t border-white/5 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="headline-xl mb-16 text-[clamp(2rem,6vw,5rem)] text-studio-ivory">
          STORIES END.
          <br />
          MEMORIES DON&apos;T.
        </h2>

        <div className="mb-16 flex flex-wrap gap-6 md:gap-10">
          {[
            { label: "INSTAGRAM ↗", href: "https://instagram.com" },
            { label: "YOUTUBE ↗", href: "https://youtube.com" },
            { label: "WHATSAPP ↗", onClick: () => openWhatsApp() },
            { label: "EMAIL ↗", href: "mailto:hello@lensandlight.studio" },
          ].map((item) =>
            item.onClick ? (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="cta-link text-studio-muted hover:text-studio-ivory"
              >
                {item.label}
              </button>
            ) : (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-link text-studio-muted hover:text-studio-ivory"
              >
                {item.label}
              </a>
            )
          )}
        </div>

        <nav className="mb-20 flex flex-wrap gap-6">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                to={link.href}
                className="label-xs text-studio-muted hover:text-studio-ivory"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="label-xs text-studio-muted hover:text-studio-ivory"
              >
                {link.label}
              </a>
            )
          )}
          <a href="#final-cta" className="label-xs text-studio-muted hover:text-studio-ivory">
            CONTACT
          </a>
        </nav>

        <p className="headline-xl mb-6 overflow-hidden text-[clamp(3rem,14vw,12rem)] leading-[0.85] text-studio-ivory/10">
          {siteConfig.brandName.toUpperCase()}®
        </p>

        <p className="label-xs text-studio-muted/60">{siteConfig.copyright}</p>
      </div>
    </footer>
  );
}
