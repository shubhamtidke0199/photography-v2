import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";
import { reels } from "@/config/homepage";

export default function ReelsStrip() {
  return (
    <section className="section-dark overflow-hidden px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel className="mb-6">VERTICAL CINEMA</SectionLabel>
        <h2 className="headline-xl mb-4 text-[clamp(2.5rem,6vw,5.5rem)]">
          9:16
          <br />
          STORIES.
        </h2>
        <p className="mb-16 max-w-md font-sans text-sm text-studio-muted">
          Cinema doesn&apos;t always need a big screen.
        </p>

        <div className="flex gap-4 overflow-x-auto pb-4 md:gap-6">
          {reels.map((reel) => (
            <div
              key={reel.title}
              className="group relative flex-shrink-0"
              data-cursor="film"
            >
              <img
                src={reel.poster}
                alt={reel.title}
                className="aspect-[9/16] h-[420px] w-auto object-cover transition-transform duration-700 group-hover:scale-[1.02] md:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-4 font-sans text-[10px] uppercase tracking-[0.2em] text-white">
                {reel.title}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <CTAButton href="#films">WATCH MORE ↗</CTAButton>
        </div>
      </div>
    </section>
  );
}
