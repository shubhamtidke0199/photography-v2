import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const CURSOR_LABELS: Record<string, string> = {
  gallery: "VIEW ↗",
  film: "PLAY ▶",
  story: "EXPLORE ↗",
  cta: "",
};

export default function CustomCursor() {
  const isMobile = useIsMobile();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (isMobile) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorType = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorType) {
        setLabel(CURSOR_LABELS[cursorType] || "");
        setExpanded(cursorType === "cta");
      } else {
        setLabel("");
        setExpanded(false);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      className="pointer-events-none fixed z-[9999] mix-blend-difference"
      style={{
        left: pos.x,
        top: pos.y,
        transform: "translate(-50%, -50%)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s ease, width 0.3s ease, height 0.3s ease",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full border border-white/80 text-white"
        style={{
          width: expanded ? 48 : label ? "auto" : 8,
          height: expanded ? 48 : label ? "auto" : 8,
          padding: label ? "6px 12px" : 0,
          fontSize: 10,
          letterSpacing: "0.12em",
          fontFamily: "var(--font-sans)",
        }}
      >
        {label}
      </div>
    </div>
  );
}
