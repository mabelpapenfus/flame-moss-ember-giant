import { useEffect } from "react";
import { X } from "lucide-react";

export function ImageZoom({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg p-4">
      <button type="button" className="absolute inset-0" aria-label="Close photo" onClick={onClose} />
      <img
        src={src}
        alt={alt}
        className="relative z-10 h-[min(92vh,960px)] w-[min(92vw,960px)] cursor-pointer object-contain"
        onClick={onClose}
      />
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        className="absolute top-3 right-3 z-20 flex min-h-11 min-w-11 items-center justify-center rounded-md bg-surface text-fg"
      >
        <X className="size-5" />
      </button>
    </div>
  );
}
