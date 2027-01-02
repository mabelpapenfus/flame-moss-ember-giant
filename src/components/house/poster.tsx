import { useEffect, useState } from "react";
import { posterSrc } from "@/lib/catalog";
import { cn } from "@/lib/cn";

function FilmMark({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 bg-surface-2" title={name}>
      <svg viewBox="0 0 64 96" className="h-full w-full" aria-hidden="true">
        <rect width="64" height="96" fill="var(--color-surface-2)" />
        <rect x="3" y="10" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="3" y="22" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="3" y="34" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="3" y="46" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="3" y="58" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="3" y="70" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="57" y="10" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="57" y="22" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="57" y="34" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="57" y="46" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="57" y="58" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="57" y="70" width="4" height="5" rx="0.6" fill="var(--color-violet)" opacity="0.7" />
        <rect x="14" y="16" width="36" height="22" rx="2" fill="var(--color-bg)" stroke="var(--color-pink)" strokeWidth="1.2" />
        <path d="M32 40 L20 62 L44 62 Z" fill="var(--color-pink)" opacity="0.18" />
        <circle cx="32" cy="66" r="4.2" fill="var(--color-fg)" />
        <path d="M21 86c1.6-9 6.4-13 11-13s9.4 4 11 13v4H21z" fill="var(--color-fg)" />
        <path d="M16 90h32" stroke="var(--color-violet)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function Poster({
  id,
  name,
  src,
  fallback,
  className,
  onExpand,
  onPress,
  expandHint = false,
}: {
  id: string;
  name: string;
  src?: string | null;
  fallback?: string | null;
  className?: string;
  onExpand?: () => void;
  onPress?: () => void;
  expandHint?: boolean;
}) {
  const chain = [src, fallback, posterSrc(id, "small"), posterSrc(id, "medium")].filter(
    (item, index, all): item is string => Boolean(item) && all.indexOf(item) === index,
  );
  const [index, setIndex] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    setIndex(0);
  }, [id, src, fallback]);

  const current = chain[index];
  const expandable = Boolean(current && loadedSrc === current && onExpand);
  const activate = onPress ?? (expandable ? onExpand : undefined);

  return (
    <div className={cn("relative aspect-poster overflow-hidden bg-surface-2", className)}>
      {current ? (
        <img
          src={current}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
          onLoad={() => setLoadedSrc(current)}
          onError={() => {
            setLoadedSrc(null);
            setIndex((value) => value + 1);
          }}
        />
      ) : (
        <FilmMark name={name} />
      )}
      {activate ? (
        <button
          type="button"
          onClick={activate}
          aria-label={onPress ? `Open details for ${name}` : `View larger poster for ${name}`}
          className="absolute inset-0 cursor-pointer"
        />
      ) : null}
      {expandable && expandHint ? (
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Expand ${name} poster`}
          className="absolute right-1 bottom-1 z-10 size-8"
        >
          <img src="/expand-hint.png" alt="" className="size-full" />
        </button>
      ) : null}
    </div>
  );
}
