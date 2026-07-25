import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";
import { destinations } from "@/config/homepage";
import { useEnquiry } from "@/context/EnquiryContext";

export default function Destinations() {
  const [active, setActive] = useState<string | null>(null);
  const { openEnquiry } = useEnquiry();

  const activeImage = destinations.find((d) => d.city === active)?.image;

  return (
    <section className="section-dark relative overflow-hidden px-6 py-24 md:px-10 md:py-32">
      {activeImage && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            backgroundImage: `url(${activeImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.2,
          }}
        />
      )}

      <div className="relative mx-auto max-w-[1600px]">
        <SectionLabel className="mb-12">STORIES HAVE TAKEN US TO</SectionLabel>

        <div className="mb-20">
          {destinations.map((dest) => (
            <button
              key={dest.city}
              type="button"
              onMouseEnter={() => setActive(dest.city)}
              onMouseLeave={() => setActive(null)}
              className="headline-xl block w-full border-b border-white/5 py-4 text-left text-[clamp(2rem,8vw,7rem)] leading-none text-studio-ivory/30 transition-colors hover:text-studio-ivory md:py-6"
            >
              {dest.city}
            </button>
          ))}
        </div>

        <div>
          <SectionLabel className="mb-4">WHERE NEXT?</SectionLabel>
          <h3 className="headline-xl mb-8 text-4xl md:text-5xl">
            AVAILABLE
            <br />
            WORLDWIDE.
          </h3>
          <CTAButton onClick={() => openEnquiry()}>ENQUIRE ↗</CTAButton>
        </div>
      </div>
    </section>
  );
}
