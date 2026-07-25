import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";
import { services } from "@/config/homepage";

export default function ServicesCinema() {
  return (
    <section id="services" className="section-dark px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel className="mb-6">WHAT WE CREATE</SectionLabel>
        <h2 className="headline-xl mb-20 text-[clamp(2.5rem,6vw,5.5rem)]">
          STORIES IN
          <br />
          EVERY FORM.
        </h2>

        <div className="space-y-24 md:space-y-32">
          {services.map((service, i) => {
            const imageLeft = i % 2 === 0;
            return (
              <article
                key={service.num}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  imageLeft ? "" : "lg:[&>*:first-child]:order-2"
                }`}
              >
                <div className="group relative overflow-hidden" data-cursor="gallery">
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                      service.wide ? "aspect-[21/10]" : "aspect-[3/4] max-h-[70vh]"
                    }`}
                  />
                </div>

                <div className={imageLeft ? "lg:pl-8" : "lg:pr-8"}>
                  <span className="label-xs mb-4 block">{service.num}</span>
                  <h3 className="headline-xl mb-6 text-[clamp(2rem,4vw,3.5rem)]">
                    {service.title}
                  </h3>
                  <p className="mb-8 max-w-md font-sans text-sm leading-relaxed text-studio-muted">
                    {service.copy}
                  </p>
                  {service.cta && (
                    <CTAButton
                      href={service.cta.includes("FILM") ? "#films" : "#archive"}
                    >
                      {service.cta}
                    </CTAButton>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
