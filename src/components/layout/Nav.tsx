import { useEffect, useState } from "react";
import { Link } from "react-router";
import { siteConfig } from "@/config";
import { navLinks } from "@/config/homepage";
import { useEnquiry } from "@/context/EnquiryContext";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-studio-bg/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6 md:py-8"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10">
        <Link
          to="/"
          className="font-serif text-lg md:text-xl tracking-[0.08em] text-studio-ivory transition-opacity hover:opacity-60"
        >
          {siteConfig.brandName.toUpperCase()}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                to={link.href}
                className="font-sans text-[11px] uppercase tracking-[0.18em] text-studio-ivory/80 transition-opacity hover:opacity-100 hover:text-studio-ivory"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-[11px] uppercase tracking-[0.18em] text-studio-ivory/80 transition-opacity hover:opacity-100 hover:text-studio-ivory"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <button
          type="button"
          onClick={() => openEnquiry()}
          className="font-sans text-[11px] uppercase tracking-[0.18em] text-studio-ivory transition-opacity hover:opacity-60"
          data-cursor="cta"
        >
          BOOK A SHOOT ↗
        </button>
      </div>
    </header>
  );
}
