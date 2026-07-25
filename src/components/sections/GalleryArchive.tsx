import { useEffect, useRef, useState } from "react";
import VortexGallery from "@/lib/VortexGallery";
import { galleryConfig } from "@/config";
import ImageDetailOverlay from "@/components/ImageDetailOverlay";
import SectionLabel from "@/components/ui/SectionLabel";
import { useIsMobile } from "@/hooks/use-mobile";
import { masonryImages } from "@/config/homepage";

export default function GalleryArchive() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vortexRef = useRef<VortexGallery | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const isMobile = useIsMobile();
  const images = galleryConfig.images;

  useEffect(() => {
    if (isMobile || !canvasRef.current || images.length === 0) return;

    const vortex = new VortexGallery(
      canvasRef.current,
      images.map((i) => i.src),
      { background: 0x080808 }
    );
    vortexRef.current = vortex;

    return () => vortex.destroy();
  }, [isMobile, images]);

  useEffect(() => {
    vortexRef.current?.setPaused(selectedIdx !== null);
  }, [selectedIdx]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const vortex = vortexRef.current;
    const canvas = canvasRef.current;
    if (!vortex || !canvas) return;
    const idx = vortex.pickAtScreen(
      e.clientX,
      e.clientY,
      canvas.getBoundingClientRect()
    );
    if (idx !== null) setSelectedIdx(idx);
  };

  return (
    <section id="archive" className="section-dark px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel className="mb-6">THE ARCHIVE</SectionLabel>
        <h2 className="headline-xl mb-12 text-[clamp(2.5rem,6vw,5.5rem)]">
          MOMENTS
          <br />
          WE CAN&apos;T FORGET.
        </h2>

        {!isMobile ? (
          <div className="relative h-[80vh] w-full overflow-hidden">
            <canvas
              ref={canvasRef}
              onClick={handleClick}
              className="absolute inset-0 h-full w-full cursor-none"
              data-cursor="gallery"
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 label-xs text-studio-muted">
              SCROLL TO EXPLORE · CLICK TO VIEW
            </p>
          </div>
        ) : (
          <MasonryGrid onSelect={(idx) => setSelectedIdx(idx)} />
        )}
      </div>

      <ImageDetailOverlay
        image={selectedIdx !== null ? images[selectedIdx] : null}
        onClose={() => setSelectedIdx(null)}
      />
    </section>
  );
}

function MasonryGrid({ onSelect }: { onSelect: (idx: number) => void }) {
  const images = galleryConfig.images;

  return (
    <div className="grid grid-cols-6 gap-3 md:gap-4">
      {masonryImages.map((item, i) => {
        const imgIdx = i % images.length;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(imgIdx)}
            className={`overflow-hidden ${item.className}`}
            data-cursor="gallery"
          >
            <img
              src={item.src}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </button>
        );
      })}
    </div>
  );
}
