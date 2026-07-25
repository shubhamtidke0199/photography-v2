import { Link } from "react-router";
import { siteConfig, infoPageConfig } from "@/config";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Info() {
  const cfg = infoPageConfig;
  if (
    !cfg.title &&
    cfg.paragraphs.length === 0 &&
    cfg.contactEntries.length === 0
  ) {
    return null;
  }

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100vw",
        background: "#ffffff",
        color: "#000000",
        overflowX: "hidden",
      }}
    >
      {/* Top-left Logo — back home */}
      {siteConfig.brandName && (
        <Link
          to="/"
          style={{
            position: "fixed",
            top: "24px",
            left: "32px",
            fontFamily: "'Times New Roman', serif",
            fontSize: "18px",
            fontWeight: 400,
            color: "#000000",
            letterSpacing: "0.05em",
            textDecoration: "none",
            transition: "opacity 0.3s ease",
            zIndex: 10,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {siteConfig.brandName}
        </Link>
      )}

      {/* Top-right Back */}
      {cfg.backLinkLabel && (
        <Link
          to="/"
          style={{
            position: "fixed",
            top: "24px",
            right: "32px",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            color: "#000000",
            textDecoration: "none",
            transition: "opacity 0.3s ease",
            zIndex: 10,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {cfg.backLinkLabel}
        </Link>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
          gap: "64px",
          maxWidth: "1720px",
          margin: "0 auto",
          padding: "200px 48px 80px",
          boxSizing: "border-box",
          alignItems: "start",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* LEFT — Bio */}
        <div>
          {cfg.eyebrow && (
            <p
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "11px",
                fontWeight: 400,
                color: "#000000",
                opacity: 0.5,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                margin: "0 0 28px 0",
              }}
            >
              {cfg.eyebrow}
            </p>
          )}

          {cfg.title && (
            <h1
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "clamp(32px, 3.6vw, 52px)",
                fontWeight: 400,
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                margin: "0 0 40px 0",
              }}
            >
              {cfg.title}
            </h1>
          )}

          {cfg.paragraphs.length > 0 && (
            <div
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#111",
              }}
            >
              {cfg.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: "0 0 18px 0" }}>
                  {p}
                </p>
              ))}
            </div>
          )}

          {/* Contact Form */}
          <ContactForm />
        </div>

        {/* RIGHT — Contact */}
        {(cfg.contactLabel ||
          cfg.contactEntries.length > 0 ||
          siteConfig.copyright) && (
          <div
            style={{
              alignSelf: "center",
            }}
          >
            {cfg.contactLabel && (
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "11px",
                  fontWeight: 400,
                  color: "#000000",
                  opacity: 0.5,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 24px 0",
                }}
              >
                {cfg.contactLabel}
              </p>
            )}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20your%20photography%20services."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 20px",
                background: "#25D366",
                color: "#fff",
                borderRadius: "8px",
                textDecoration: "none",
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                marginBottom: "28px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#128C7E";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#25D366";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat with us on WhatsApp
            </a>

            {cfg.contactEntries.length > 0 && (
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "130px 1fr",
                  rowGap: "14px",
                  columnGap: "20px",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "15px",
                  margin: 0,
                }}
              >
                {cfg.contactEntries.map((entry, i) => (
                  <ContactRow key={i} entry={entry} />
                ))}
              </dl>
            )}

            {/* Quick Services List */}
            <div style={{ marginTop: "40px" }}>
              <p
                style={{
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "11px",
                  fontWeight: 400,
                  color: "#000000",
                  opacity: 0.5,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  margin: "0 0 16px 0",
                }}
              >
                Our Services
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {[
                  "Wedding Photography",
                  "Pre-Wedding Shoots",
                  "Event Photography",
                  "Solo Portraits",
                  "Videography & Films",
                ].map((service) => (
                  <Link
                    key={service}
                    to="/"
                    style={{
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      fontSize: "14px",
                      color: "#000",
                      opacity: 0.7,
                      textDecoration: "none",
                      padding: "8px 0",
                      borderBottom: "1px solid rgba(0,0,0,0.06)",
                      transition: "opacity 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = "1";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = "0.7";
                    }}
                  >
                    {service}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>

            {siteConfig.copyright && (
              <div
                style={{
                  marginTop: "48px",
                  paddingTop: "24px",
                  borderTop: "1px solid rgba(0,0,0,0.12)",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontSize: "12px",
                  color: "#000",
                  opacity: 0.4,
                  letterSpacing: "0.02em",
                }}
              >
                {siteConfig.copyright}
              </div>
            )}
          </div>
        )}
      </div>

      <WhatsAppButton />
    </div>
  );
}

function ContactRow({
  entry,
}: {
  entry: { label: string; value: string; href?: string };
}) {
  const valueLines = entry.value.split("\n");
  const content =
    valueLines.length > 1
      ? valueLines.map((line, i) => (
          <span key={i}>
            {line}
            {i < valueLines.length - 1 && <br />}
          </span>
        ))
      : entry.value;

  return (
    <>
      <dt style={{ opacity: 0.5 }}>{entry.label}</dt>
      <dd
        style={{
          margin: 0,
          lineHeight: valueLines.length > 1 ? 1.6 : 1.4,
        }}
      >
        {entry.href ? (
          <a
            href={entry.href}
            target={entry.href.startsWith("http") ? "_blank" : undefined}
            rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
            style={{
              color: "#000",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            {content}
          </a>
        ) : (
          content
        )}
      </dd>
    </>
  );
}
