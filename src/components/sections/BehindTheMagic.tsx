import SectionLabel from "@/components/ui/SectionLabel";
import { btsItems } from "@/config/homepage";

export default function BehindTheMagic() {
  return (
    <section className="section-ivory overflow-hidden px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel ivory className="mb-6">
          WHAT YOU DON&apos;T SEE
        </SectionLabel>
        <h2 className="headline-xl mb-6 text-[clamp(2.5rem,6vw,5.5rem)] text-studio-bg">
          BEHIND
          <br />
          THE MAGIC.
        </h2>
        <p className="mb-16 max-w-md font-sans text-sm text-studio-bg/60">
          The photograph looks effortless.
          <br />
          Getting it wasn&apos;t.
        </p>

        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide md:gap-8">
          {btsItems.map((item, i) => (
            <div
              key={i}
              className="relative flex-shrink-0"
              style={{ transform: `rotate(${item.rotate}deg)` }}
            >
              <img
                src={item.src}
                alt=""
                className="h-64 w-48 object-cover shadow-xl md:h-80 md:w-60"
              />
              {item.note && (
                <span
                  className="absolute -bottom-3 -right-2 font-serif text-sm italic text-studio-bg/50"
                  style={{ transform: `rotate(${-item.rotate + 5}deg)` }}
                >
                  {item.note}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
