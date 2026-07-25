import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";
import { fashionGallery } from "@/config/homepage";

gsap.registerPlugin(ScrollTrigger);

export default function FashionShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(".fashion-row-top", {
        x: -200,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to(".fashion-row-bottom", {
        x: 200,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const blocks = [
    {
      title: "MODEL PORTFOLIOS",
      copy: "Portraits that don't just show what you look like. They show who you could become.",
      cta: "VIEW PORTFOLIOS ↗",
    },
    {
      title: "FASHION",
      copy: "Editorials. Lookbooks. Campaigns. Images built to command attention.",
      cta: "VIEW FASHION ↗",
    },
    {
      title: "ADVERTISING",
      copy: "From the first concept to the final frame. Photography and films designed around your brand.",
      cta: "START A CAMPAIGN ↗",
    },
    {
      title: "COMMERCIAL FILMS",
      copy: "Not content. Cinema with a purpose.",
      cta: "WATCH COMMERCIAL WORK ↗",
    },
  ];

  return (
    <section ref={sectionRef} className="section-ivory overflow-hidden px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel ivory className="mb-6">
          BEYOND THE MOMENT
        </SectionLabel>
        <h2 className="headline-xl mb-16 text-[clamp(2.5rem,6vw,5.5rem)] text-studio-bg">
          WE DON&apos;T JUST
          <br />
          DOCUMENT
          <br />
          REALITY.
          <br />
          <em className="italic">WE DIRECT IT.</em>
        </h2>

        <div className="relative mb-20 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[
            "/images/solo_01.jpg",
            "/images/solo_02.jpg",
            "/images/event_04.jpg",
            "/images/solo_04.jpg",
          ].map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`object-cover ${i === 0 ? "col-span-2 row-span-2 aspect-[3/4]" : "aspect-square"}`}
              data-cursor="gallery"
            />
          ))}
        </div>

        <div className="mb-20 grid gap-12 md:grid-cols-2">
          {blocks.map((block) => (
            <div key={block.title}>
              <h3 className="headline-xl mb-4 text-3xl text-studio-bg">{block.title}</h3>
              <p className="mb-6 font-sans text-sm text-studio-bg/60">{block.copy}</p>
              <CTAButton variant="secondary">{block.cta}</CTAButton>
            </div>
          ))}
        </div>

        <div className="space-y-4 overflow-hidden">
          <div className="fashion-row-top flex gap-4 will-change-transform">
            {[...fashionGallery.top, ...fashionGallery.top].map((src, i) => (
              <img
                key={`top-${i}`}
                src={src}
                alt=""
                className="h-48 w-72 flex-shrink-0 object-cover md:h-64 md:w-96"
                data-cursor="gallery"
              />
            ))}
          </div>
          <div className="fashion-row-bottom flex gap-4 will-change-transform">
            {[...fashionGallery.bottom, ...fashionGallery.bottom].map((src, i) => (
              <img
                key={`bot-${i}`}
                src={src}
                alt=""
                className="h-48 w-72 flex-shrink-0 object-cover md:h-64 md:w-96"
                data-cursor="gallery"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
