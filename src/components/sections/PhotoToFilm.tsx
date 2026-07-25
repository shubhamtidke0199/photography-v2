import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";

gsap.registerPlugin(ScrollTrigger);

export default function PhotoToFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const video = videoRef.current;
    const text = textRef.current;
    if (!section || !image || !video || !text) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
        },
      });

      tl.to(image, {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        ease: "none",
      })
        .to(text, { opacity: 0, duration: 0.3 }, 0)
        .to(
          ".photo-still",
          { opacity: 0, duration: 0.2 },
          0.7
        )
        .to(
          video,
          { opacity: 1, duration: 0.3 },
          0.75
        )
        .fromTo(
          ".film-text",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.85
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-ivory relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <div ref={textRef} className="absolute left-6 top-24 z-10 md:left-10 md:top-32">
        <SectionLabel ivory>A PHOTOGRAPH CAN ONLY SAY SO MUCH.</SectionLabel>
      </div>

      <div
        ref={imageRef}
        className="relative overflow-hidden"
        style={{ width: "55vw", height: "65vh" }}
      >
        <img
          src="/images/prewedding_03.jpg"
          alt=""
          className="photo-still absolute inset-0 h-full w-full object-cover"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          className="absolute inset-0 h-full w-full object-cover opacity-0"
        >
          <source src="/videos/showreel.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="film-text pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 text-center opacity-0">
        <h2 className="headline-xl mb-8 text-[clamp(2rem,6vw,5rem)] text-studio-ivory">
          SOME MOMENTS
          <br />
          NEED TO
          <br />
          <em className="italic">MOVE.</em>
        </h2>
        <div className="pointer-events-auto">
          <CTAButton href="#films">EXPLORE OUR FILMS ↗</CTAButton>
        </div>
      </div>
    </section>
  );
}
