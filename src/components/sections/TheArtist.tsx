import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";
import { artistStats } from "@/config/homepage";

export default function TheArtist() {
  return (
    <section id="artist" className="section-dark px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <img
            src="/images/solo_05.jpg"
            alt="The artist"
            className="aspect-[3/4] w-full object-cover grayscale"
          />
        </div>

        <div className="flex flex-col justify-center">
          <SectionLabel className="mb-6">THE PERSON BEHIND THE FRAME</SectionLabel>
          <h2 className="headline-xl mb-10 text-[clamp(2.5rem,5vw,4.5rem)]">
            BEHIND
            <br />
            THE LENS.
          </h2>

          <blockquote className="mb-12 font-serif text-xl leading-relaxed text-studio-ivory/90 md:text-2xl">
            &ldquo;I don&apos;t want you to pose for photographs.
            <br />
            <br />
            I want you to forget there&apos;s a camera in the room.
            <br />
            <br />
            Somewhere between the chaos, laughter, nerves and silence — that&apos;s
            where the photographs live.&rdquo;
          </blockquote>

          <div className="mb-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {artistStats.map((stat) => (
              <div key={stat.label}>
                <p className="headline-xl text-3xl text-studio-champagne">{stat.value}</p>
                <p className="label-xs mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <CTAButton href="/info">MEET THE ARTIST ↗</CTAButton>
        </div>
      </div>
    </section>
  );
}
