import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";
import { films } from "@/config/homepage";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  onPlay: () => void;
}

export default function FilmsHorizontal({ onPlay }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 80),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          pin: true,
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="films" ref={sectionRef} className="section-dark overflow-hidden px-6 py-24 md:px-10 md:py-32">
      <div className="mb-16">
        <SectionLabel className="mb-6">MOTION PICTURES</SectionLabel>
        <h2 className="headline-xl text-[clamp(2.5rem,6vw,5.5rem)]">
          STORIES
          <br />
          IN MOTION.
        </h2>
      </div>

      <div
        ref={trackRef}
        className="flex gap-8 md:gap-12"
      >
        {films.map((film) => (
          <button
            key={film.title}
            type="button"
            onClick={onPlay}
            className="group flex-shrink-0 text-left"
            data-cursor="film"
          >
            <div className="relative mb-6 w-[80vw] overflow-hidden md:w-[60vw] lg:w-[45vw]">
              <img
                src={film.poster}
                alt={film.title}
                className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-white">
                  PLAY ▶
                </span>
              </div>
            </div>
            <h3 className="headline-xl mb-1 text-2xl">{film.title}</h3>
            <p className="label-xs">{film.duration}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
