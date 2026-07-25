import { Link } from "react-router";

const services = [
  {
    title: "Wedding Photography",
    description:
      "Complete coverage of your special day — from getting ready to the last dance. Candid moments, portraits, and details that tell your love story.",
    image: "/images/wedding_03.jpg",
    features: ["Full Day Coverage", "2 Photographers", "500+ Edited Photos", "Premium Album"],
  },
  {
    title: "Pre-Wedding Shoots",
    description:
      "Creative couple portraits at stunning locations. Beach, mountains, urban — we craft a visual narrative of your journey together.",
    image: "/images/prewedding_01.jpg",
    features: ["Multi-Location", "Costume Changes", "Drone Shots", "Cinematic Video"],
  },
  {
    title: "Event Photography",
    description:
      "Corporate galas, concerts, birthdays, and festivals. We capture the energy, the people, and the atmosphere of your event.",
    image: "/images/event_01.jpg",
    features: ["Same-Day Edits", "Live Gallery", "Group Shots", "Venue Coverage"],
  },
  {
    title: "Solo Portraits",
    description:
      "Headshots, fashion, creative portraits — studio or location. Professional lighting and direction to bring out your best.",
    image: "/images/solo_01.jpg",
    features: ["Studio or Outdoor", "Wardrobe Guide", "Retouching", "Same-Day Preview"],
  },
  {
    title: "Videography & Films",
    description:
      "Cinematic wedding films, event highlights, corporate videos, and drone cinematography. 4K quality with professional editing.",
    image: "/images/video_01.jpg",
    features: ["4K Cinema Quality", "Drone Aerials", "Color Grading", "Music Licensing"],
  },
  {
    title: "Custom Packages",
    description:
      "Need something unique? We create bespoke photography and videography packages tailored to your specific requirements.",
    image: "/images/prewedding_04.jpg",
    features: ["Tailored Pricing", "Multi-Day Events", "Destination Shoots", "Rush Delivery"],
  },
];

export default function ServicesSection() {
  return (
    <section
      style={{
        background: "#ffffff",
        padding: "100px 48px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              color: "#000",
              opacity: 0.5,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              margin: "0 0 16px 0",
            }}
          >
            What We Offer
          </p>
          <h2
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "clamp(28px, 3vw, 42px)",
              fontWeight: 400,
              color: "#000",
              lineHeight: 1.15,
              margin: "0 0 16px 0",
            }}
          >
            Photography & Film Services
          </h2>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "16px",
              color: "#000",
              opacity: 0.6,
              lineHeight: 1.6,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            From intimate portraits to grand celebrations, we offer a complete
            range of professional photography and videography services.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "32px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,0.08)",
                transition: "all 0.3s ease",
                background: "#fafafa",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div
                style={{
                  width: "100%",
                  height: "220px",
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              {/* Content */}
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    fontFamily: "'Times New Roman', serif",
                    fontSize: "22px",
                    fontWeight: 400,
                    color: "#000",
                    margin: "0 0 10px 0",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "14px",
                    color: "#000",
                    opacity: 0.6,
                    lineHeight: 1.6,
                    margin: "0 0 16px 0",
                  }}
                >
                  {service.description}
                </p>

                {/* Features */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginBottom: "20px",
                  }}
                >
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      style={{
                        padding: "5px 12px",
                        background: "rgba(0,0,0,0.05)",
                        borderRadius: "100px",
                        fontSize: "11px",
                        fontFamily: "system-ui, -apple-system, sans-serif",
                        color: "#000",
                        opacity: 0.7,
                        letterSpacing: "0.02em",
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Link
                  to="/info"
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#000",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "opacity 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "0.6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "1";
                  }}
                >
                  Inquire Now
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
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
