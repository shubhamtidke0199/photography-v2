import { useState } from "react";

const services = [
  "Wedding Photography",
  "Pre-Wedding Shoot",
  "Event Photography",
  "Solo Portrait Shoot",
  "Videography & Films",
  "Other",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        message: "",
      });
    }, 3000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    fontSize: "15px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    border: "1px solid rgba(0,0,0,0.15)",
    borderRadius: "6px",
    background: "#fafafa",
    color: "#000",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    fontWeight: 500,
    color: "#000",
    opacity: 0.6,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    marginBottom: "8px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  };

  return (
    <div
      style={{
        marginTop: "48px",
        padding: "40px",
        background: "#fafafa",
        borderRadius: "12px",
        border: "1px solid rgba(0,0,0,0.08)",
      }}
    >
      <p
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "11px",
          fontWeight: 400,
          color: "#000000",
          opacity: 0.5,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          margin: "0 0 20px 0",
        }}
      >
        Book a Session
      </p>

      <h2
        style={{
          fontFamily: "'Times New Roman', serif",
          fontSize: "clamp(24px, 2.4vw, 32px)",
          fontWeight: 400,
          lineHeight: 1.15,
          margin: "0 0 32px 0",
          color: "#000",
        }}
      >
        Let&apos;s create something beautiful together
      </h2>

      {submitted ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "#25D366",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "22px",
              fontWeight: 400,
              margin: "0 0 8px 0",
            }}
          >
            Thank you!
          </h3>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "14px",
              color: "#000",
              opacity: 0.6,
              margin: 0,
            }}
          >
            We&apos;ll get back to you within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            <div>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                style={inputStyle}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.4)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")
                }
              />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                style={inputStyle}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.4)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")
                }
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            <div>
              <label style={labelStyle}>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                style={inputStyle}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.4)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")
                }
              />
            </div>
            <div>
              <label style={labelStyle}>Event Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.4)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")
                }
              />
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Service Required</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              style={{
                ...inputStyle,
                appearance: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 16px center",
                paddingRight: "40px",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "rgba(0,0,0,0.4)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")
              }
            >
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your event, vision, and any specific requirements..."
              rows={4}
              style={{
                ...inputStyle,
                resize: "vertical",
                minHeight: "100px",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "rgba(0,0,0,0.4)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")
              }
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "16px 32px",
              background: "#000",
              color: "#fff",
              fontSize: "14px",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 500,
              letterSpacing: "0.04em",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#333";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#000";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Send Inquiry
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: "16px",
              fontSize: "12px",
              fontFamily: "system-ui, -apple-system, sans-serif",
              color: "#000",
              opacity: 0.4,
            }}
          >
            Or reach us directly on{" "}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#25D366",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              WhatsApp
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
