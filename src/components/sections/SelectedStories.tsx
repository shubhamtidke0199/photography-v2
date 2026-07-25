import SectionLabel from "@/components/ui/SectionLabel";
import CTAButton from "@/components/ui/CTAButton";
import { stories } from "@/config/homepage";

export default function SelectedStories() {
  return (
    <section className="section-ivory px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel ivory className="mb-6">
          SELECTED STORIES
        </SectionLabel>
        <h2 className="headline-xl mb-20 text-[clamp(2.5rem,6vw,5.5rem)] text-studio-bg">
          LOVE DOESN&apos;T
          <br />
          FOLLOW A SCRIPT.
        </h2>

        <div className="space-y-24 md:space-y-32">
          {stories.map((story) => (
            <article key={story.id} data-cursor="story">
              {story.layout === "asymmetric" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                  <img
                    src={story.images[0].src}
                    alt={story.names}
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <div className="flex flex-col justify-end gap-4">
                    <img
                      src={story.images[1].src}
                      alt=""
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <StoryText story={story} />
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={story.images[0].src}
                    alt={story.names}
                    className="aspect-[21/9] w-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 p-8 md:p-12">
                    <StoryText story={story} light />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryText({
  story,
  light,
}: {
  story: (typeof stories)[0];
  light?: boolean;
}) {
  return (
    <div className={light ? "text-studio-ivory" : "text-studio-bg"}>
      <p className="label-xs mb-2 opacity-60">STORY {story.id}</p>
      <h3 className="headline-xl mb-2 text-3xl md:text-4xl">{story.names}</h3>
      <p className="label-xs mb-4 opacity-60">{story.location}</p>
      <p className="mb-6 max-w-md font-sans text-sm opacity-80">{story.copy}</p>
      <CTAButton variant={light ? "primary" : "secondary"}>
        VIEW THEIR STORY ↗
      </CTAButton>
    </div>
  );
}
