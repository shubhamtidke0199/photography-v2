import { useEnquiry } from "@/context/EnquiryContext";
import { openWhatsApp } from "@/lib/whatsapp";
import SectionLabel from "@/components/ui/SectionLabel";

export default function FinalConversion() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="final-cta"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24 md:px-10"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/prewedding_01.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/showreel.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60" />
      <div className="film-grain" />

      <div className="relative z-10 max-w-3xl text-center">
        <SectionLabel className="mb-8">YOUR STORY COULD BE NEXT.</SectionLabel>

        <h2 className="headline-xl mb-10 text-[clamp(2.5rem,8vw,6rem)] text-studio-ivory">
          LET&apos;S MAKE
          <br />
          SOMETHING
          <br />
          <em className="italic">UNFORGETTABLE.</em>
        </h2>

        <p className="mb-12 font-sans text-sm leading-relaxed text-studio-muted">
          Tell us where.
          <br />
          Tell us when.
          <br />
          We&apos;ll take it from there.
        </p>

        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="border border-studio-ivory/30 bg-studio-ivory/10 px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-studio-ivory backdrop-blur-sm transition-all hover:bg-studio-ivory hover:text-studio-bg"
            data-cursor="cta"
          >
            CHECK YOUR DATE ↗
          </button>
          <button
            type="button"
            onClick={() => openWhatsApp()}
            className="font-sans text-xs uppercase tracking-[0.2em] text-studio-muted transition-colors hover:text-studio-ivory"
            data-cursor="cta"
          >
            WHATSAPP US ↗
          </button>
        </div>

        <p className="label-xs mt-16 text-studio-muted/60">
          DESTINATION WEDDINGS · EVENTS · PORTRAITS · FILMS · FASHION · COMMERCIAL
        </p>
      </div>
    </section>
  );
}
