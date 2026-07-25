interface Props {
  open: boolean;
  onClose: () => void;
}

export default function VideoModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 z-10 font-sans text-xs uppercase tracking-widest text-white/60 hover:text-white"
      >
        CLOSE ✕
      </button>
      <video
        autoPlay
        controls
        playsInline
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] max-w-[90vw]"
      >
        <source src="/videos/showreel.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
