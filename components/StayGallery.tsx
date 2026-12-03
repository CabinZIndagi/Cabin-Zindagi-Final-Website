"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";

/**
 * The media panel of a listing card. With owner photos it shows a gallery
 * (arrows, counter, tap to open full screen) plus a toggle to the live map;
 * without photos it is just the map, as before.
 */
export function StayGallery({
  name,
  lat,
  lng,
  photos = [],
  photoCredit,
}: {
  name: string;
  lat: number;
  lng: number;
  photos?: string[];
  photoCredit?: string;
}) {
  const hasPhotos = photos.length > 0;
  const [view, setView] = useState<"photos" | "map">(
    hasPhotos ? "photos" : "map",
  );
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const go = useCallback(
    (step: number) =>
      setIndex((i) => (i + step + photos.length) % photos.length),
    [photos.length],
  );

  // Keyboard control while the full-screen viewer is open.
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [fullscreen, go]);

  const arrowCls =
    "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/65";

  return (
    <div className="relative min-h-[220px] bg-black/5 dark:bg-white/5">
      {view === "map" || !hasPhotos ? (
        <iframe
          title={`Map — ${name}`}
          src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
        />
      ) : (
        <>
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="absolute inset-0 cursor-zoom-in"
            aria-label={`Open photos of ${name}`}
          >
            <Image
              src={photos[index]}
              alt={`${name} — photo ${index + 1} of ${photos.length}`}
              fill
              sizes="(min-width: 768px) 300px, 100vw"
              className="object-cover"
            />
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className={`${arrowCls} left-2`}
                aria-label="Previous photo"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className={`${arrowCls} right-2`}
                aria-label="Next photo"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chevron_right
                </span>
              </button>
              <span className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-xs font-semibold text-white">
                {index + 1} / {photos.length}
              </span>
            </>
          )}
        </>
      )}

      {hasPhotos && view === "photos" && photoCredit && (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90">
          Photo: {photoCredit}
        </span>
      )}

      {/* Photos ⇄ map toggle, only when there is something to toggle to */}
      {hasPhotos && (
        <button
          type="button"
          onClick={() => setView((v) => (v === "photos" ? "map" : "photos"))}
          className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:bg-white"
        >
          <span className="material-symbols-outlined text-[16px]">
            {view === "photos" ? "map" : "photo_library"}
          </span>
          {view === "photos" ? "Map" : `Photos (${photos.length})`}
        </button>
      )}

      {/* Portalled to <body>: the card animates in with a transform, which would
          otherwise pin this "fixed" overlay inside the card. */}
      {fullscreen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photos of ${name}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
            onClick={() => setFullscreen(false)}
          >
            <div
              className="relative h-[80vh] w-[92vw] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[index]}
                alt={`${name} — photo ${index + 1} of ${photos.length}`}
                fill
                sizes="92vw"
                className="object-contain"
                priority
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className={`${arrowCls} left-0 h-11 w-11`}
                    aria-label="Previous photo"
                  >
                    <span className="material-symbols-outlined">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className={`${arrowCls} right-0 h-11 w-11`}
                    aria-label="Next photo"
                  >
                    <span className="material-symbols-outlined">
                      chevron_right
                    </span>
                  </button>
                </>
              )}
            </div>
            <p className="absolute bottom-5 left-0 right-0 text-center text-sm text-white/80">
              {name} · {index + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close photos"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>,
          document.body,
        )}
    </div>
  );
}
