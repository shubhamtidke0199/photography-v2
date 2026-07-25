import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";

gsap.registerPlugin(ScrollTrigger);

export default function ArtisticIntro() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(".intro-image", {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".intro-text", {
        y: 40,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-dark relative overflow-hidden px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="intro-text relative z-10 lg:col-span-5">
          <SectionLabel className="mb-6">NOT JUST PHOTOGRAPHS.</SectionLabel>
          <h2 className="headline-xl text-[clamp(2.5rem,6vw,5.5rem)]">
            SOME STORIES
            <br />
            DESERVE TO BE
            <br />
            <em className="italic">FELT.</em>
          </h2>
          <p className="mt-8 max-w-sm font-sans text-sm leading-relaxed text-studio-muted">
            We photograph the moments you planned
            <br />
            and the ones you never saw coming.
          </p>
          <div className="mt-10">
            <CTAButton href="#archive">DISCOVER OUR WORK ↗</CTAButton>
          </div>
        </div>

        <div className="intro-image relative lg:col-span-7 lg:-mr-20">
          <img
            src="/images/wedding_01.jpg"
            alt="Editorial wedding portrait"
            className="aspect-[3/4] w-full max-w-xl object-cover lg:ml-auto lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
