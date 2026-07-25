import { useState, useRef } from "react";

export default function VideoShowcase() {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        background: "#0a0a0a",
        padding: "80px 48px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              color: "#ffffff",
              opacity: 0.5,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              margin: "0 0 16px 0",
            }}
          >
            Our Work
          </p>
          <h2
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "clamp(28px, 3vw, 42px)",
              fontWeight: 400,
              color: "#ffffff",
              lineHeight: 1.15,
              margin: "0 0 16px 0",
            }}
          >
            Cinematic Films & Showreels
          </h2>
          <p
            style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "15px",
              color: "#ffffff",
              opacity: 0.6,
              lineHeight: 1.6,
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            From wedding films to corporate showcases, we bring stories to life
            through stunning cinematography and professional editing.
          </p>
        </div>

        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1000px",
            margin: "0 auto",
            borderRadius: "12px",
            overflow: "hidden",
            background: "#1a1a1a",
            aspectRatio: "16/9",
          }}
        >
          {!isVisible ? (
            <div
              onClick={() => {
                setIsVisible(true);
                handlePlay();
              }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                background:
                  "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
              }}
            >
              {/* Thumbnail placeholder with play button */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: "url(/images/video_02.jpg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: 0.6,
                }}
              />
              <div
                style={{
                  position: "relative",
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.95)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="#000"
                  style={{ marginLeft: "4px" }}
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
            </div>
          ) : (
            <video
              ref={videoRef}
              src="/videos/showreel.mp4"
              controls
              autoPlay
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          )}
        </div>

        {/* Service tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            marginTop: "40px",
          }}
        >
          {[
            "Wedding Films",
            "Pre-Wedding Videos",
            "Event Coverage",
            "Corporate Films",
            "Drone Cinematography",
            "Music Videos",
          ].map((tag) => (
            <span
              key={tag}
              style={{
                padding: "10px 20px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "100px",
                color: "#ffffff",
                fontSize: "13px",
                fontFamily: "system-ui, -apple-system, sans-serif",
                opacity: 0.8,
                letterSpacing: "0.02em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
