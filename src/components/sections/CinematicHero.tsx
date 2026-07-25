import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useEnquiry } from "@/context/EnquiryContext";

interface Props {
  onShowreel: () => void;
}

export default function CinematicHero({ onShowreel }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(".hero-video", { opacity: 0 }, { opacity: 1, duration: 1.8 })
        .fromTo(".hero-label", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=1")
        .fromTo(".hero-line", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1, stagger: 0.15 }, "-=0.6")
        .fromTo(".hero-create", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2 }, "-=0.3")
        .fromTo(".hero-cta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=0.5");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      const video = videoRef.current;
      if (video) {
        video.style.transform = `scale(${1 + progress * 0.08})`;
      }
      const overlay = section.querySelector(".hero-overlay") as HTMLElement;
      if (overlay) {
        overlay.style.opacity = String(0.55 + progress * 0.2);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-studio-bg"
    >
      <div className="hero-video absolute inset-0 opacity-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/wedding_03.jpg"
          onCanPlay={() => setLoaded(true)}
          className="h-full w-full object-cover transition-transform duration-100 will-change-transform"
        >
          <source src="/videos/showreel.mp4" type="video/mp4" />
        </video>
      </div>

      {!loaded && (
        <div className="absolute inset-0 bg-studio-bg" />
      )}

      <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 transition-opacity" />
      <div className="film-grain" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36">
        <div className="max-w-4xl">
          <p className="hero-label label-xs mb-6 text-studio-ivory/70 opacity-0">
            PEOPLE · STORIES · FASHION · FILMS · BRANDS
          </p>

          <h1 className="headline-xl text-[clamp(2.5rem,8vw,7rem)] text-studio-ivory">
            <span className="hero-line block overflow-hidden">
              <span className="block">WE DON&apos;T JUST</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="block">CAPTURE.</span>
            </span>
            <span className="hero-create mt-2 block opacity-0">
              WE
              <br />
              <em className="font-serif italic text-[1.1em]">CREATE.</em>
            </span>
          </h1>

          <p className="hero-cta mt-8 max-w-md font-sans text-xs leading-relaxed tracking-wide text-studio-muted opacity-0 md:text-sm">
            Wedding Photography · Cinematography · Reels · Portraits · Events ·
            Fashion · Commercial
          </p>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-6 opacity-0 md:gap-8">
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="cta-link text-studio-ivory"
              data-cursor="cta"
            >
              START A PROJECT ↗
            </button>
            <button
              type="button"
              onClick={onShowreel}
              className="cta-link text-studio-ivory/80"
              data-cursor="film"
            >
              ▶ WATCH SHOWREEL
            </button>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="cta-link text-studio-muted"
              data-cursor="cta"
            >
              BOOK A SHOOT ↗
            </button>
          </div>
        </div>

        <p className="hero-cta label-xs text-studio-muted opacity-0">
          SCROLL TO EXPERIENCE ↓
        </p>
      </div>
    </section>
  );
}
