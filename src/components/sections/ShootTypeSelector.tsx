import { useState } from "react";
import { shootTypes } from "@/config/homepage";
import { useEnquiry } from "@/context/EnquiryContext";
import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";

export default function ShootTypeSelector() {
  const [hovered, setHovered] = useState<string | null>(null);
  const { openEnquiry } = useEnquiry();

  return (
    <section className="section-ivory relative overflow-hidden px-6 py-24 md:px-10 md:py-32">
      {hovered && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            backgroundImage: `url(${shootTypes.find((t) => t.id === hovered)?.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
          }}
        />
      )}

      <div className="relative mx-auto max-w-[1600px]">
        <SectionLabel ivory className="mb-6">
          YOUR STORY STARTS HERE
        </SectionLabel>

        <h2 className="headline-xl mb-16 text-[clamp(2.5rem,7vw,6rem)] text-studio-bg">
          WHAT ARE
          <br />
          WE SHOOTING?
        </h2>

        <ul className="divide-y divide-studio-bg/10">
          {shootTypes.map((type, i) => (
            <li key={type.id}>
              <button
                type="button"
                onMouseEnter={() => setHovered(type.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => openEnquiry(type.label)}
                className="group flex w-full items-center justify-between py-6 text-left transition-all md:py-8"
                data-cursor="cta"
              >
                <span className="font-sans text-[10px] tracking-[0.2em] text-studio-bg/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="headline-xl flex-1 pl-6 text-[clamp(1.5rem,4vw,3.5rem)] text-studio-bg transition-transform duration-500 group-hover:translate-x-4">
                  {type.label}
                </span>
                <span className="font-sans text-sm text-studio-bg/40 opacity-0 transition-opacity group-hover:opacity-100">
                  ↗
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t border-studio-bg/10 pt-10">
          <SectionLabel ivory className="mb-4">
            ALREADY HAVE A DATE?
          </SectionLabel>
          <CTAButton variant="secondary" onClick={() => openEnquiry()}>
            CHECK AVAILABILITY ↗
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
