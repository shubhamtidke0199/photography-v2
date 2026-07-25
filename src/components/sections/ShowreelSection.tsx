import SectionLabel from "@/components/ui/SectionLabel";

interface Props {
  onPlay: () => void;
}

export default function ShowreelSection({ onPlay }: Props) {
  return (
    <section className="section-dark flex min-h-[100svh] flex-col items-center justify-center px-6 py-24 text-center md:px-10">
      <SectionLabel className="mb-8">FORGET THE PORTFOLIO.</SectionLabel>

      <h2 className="headline-xl mb-12 text-[clamp(3rem,10vw,8rem)]">
        FEEL
        <br />
        THE STORY.
      </h2>

      <p className="label-xs mb-16 text-studio-muted">TURN THE SOUND ON ↑</p>

      <button
        type="button"
        onClick={onPlay}
        className="group relative w-full max-w-4xl overflow-hidden"
        data-cursor="film"
      >
        <img
          src="/images/video_02.jpg"
          alt="Showreel"
          className="aspect-video w-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 transition-colors group-hover:bg-black/20">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/60 text-xl text-white transition-transform duration-500 group-hover:scale-110">
            ▶
          </span>
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-white">
            WATCH THE SHOWREEL
          </span>
          <span className="mt-2 font-sans text-[10px] tracking-widest text-white/60">
            01:24
          </span>
        </div>
      </button>
    </section>
  );
}
