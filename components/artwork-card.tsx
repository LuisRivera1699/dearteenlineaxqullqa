"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";

import type { Artwork } from "@/lib/types/artwork";
import { cn } from "@/lib/utils";

export type ArtworkCardProps = {
  artwork: Artwork;
  artistName: string;
  /** Ruta interna de la ficha de obra (placeholder). */
  href: string;
  /** Estilo del nombre del artista (p. ej. Manrope en qullqa). */
  nameClassName?: string;
};

type MediaItem = { type: "image" | "video"; url: string };

function mediaItemsFromArtwork(artwork: Artwork): MediaItem[] {
  return [
    ...artwork.imageUrls.map((url) => ({ type: "image" as const, url })),
    ...artwork.videoUrls.map((url) => ({ type: "video" as const, url })),
  ];
}

function stopCardNavigation(e: SyntheticEvent) {
  e.preventDefault();
  e.stopPropagation();
}

function VideoSlide({ url, active }: { url: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!active) {
      el.pause();
      el.currentTime = 0;
    }
  }, [active]);

  const onEnter = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    void el.play().catch(() => {});
  }, []);

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-black"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <video
        ref={ref}
        src={url}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 box-border h-full w-full max-h-full max-w-full object-cover"
        aria-label="Vídeo de la obra"
      />
    </div>
  );
}

const imgAlt = (artwork: Artwork) =>
  artwork.title.trim() ? artwork.title : "Obra";

const metaLine =
  "text-xs leading-snug text-muted-foreground sm:text-[13px]";

export function ArtworkCard({
  artwork,
  artistName,
  href,
  nameClassName,
}: ArtworkCardProps) {
  const items = useMemo(() => mediaItemsFromArtwork(artwork), [artwork]);
  const [index, setIndex] = useState(0);
  const n = items.length;
  const safeIndex = n === 0 ? 0 : Math.min(index, n - 1);

  const go = (dir: -1 | 1) => {
    if (n <= 1) return;
    setIndex((i) => (i + dir + n) % n);
  };

  return (
    <Link
      href={href}
      className="group flex h-full min-w-0 w-full max-w-full flex-col rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <article className="flex h-full min-w-0 w-full max-w-full flex-col overflow-hidden rounded-lg border border-border/80 bg-card transition hover:border-border hover:shadow-sm">
        <div className="relative aspect-[4/5] w-full max-w-full shrink-0 overflow-hidden bg-muted">
          {n === 0 ? (
            <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-muted-foreground/10 text-xs text-muted-foreground">
              Sin imagen
            </div>
          ) : n === 1 ? (
            items[0]!.type === "image" ? (
              <Image
                src={items[0]!.url}
                alt={imgAlt(artwork)}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
            ) : (
              <VideoSlide url={items[0]!.url} active />
            )
          ) : (
            <>
              <div className="relative size-full overflow-hidden">
                {items.map((item, i) => (
                  <div
                    key={`${item.type}-${item.url}`}
                    className={cn(
                      "absolute inset-0 overflow-hidden transition-opacity duration-200",
                      i === safeIndex
                        ? "z-[1] opacity-100"
                        : "pointer-events-none z-0 opacity-0",
                    )}
                    aria-hidden={i !== safeIndex}
                  >
                    {item.type === "image" ? (
                      <Image
                        src={item.url}
                        alt={imgAlt(artwork)}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      />
                    ) : (
                      <VideoSlide url={item.url} active={i === safeIndex} />
                    )}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between gap-2 bg-gradient-to-t from-black/50 to-transparent p-2 pt-8">
                <button
                  type="button"
                  onClick={(e) => {
                    stopCardNavigation(e);
                    go(-1);
                  }}
                  className="pointer-events-auto inline-flex size-8 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <div className="pointer-events-none flex flex-1 justify-center gap-1.5">
                  {items.map((item, i) => (
                    <span
                      key={`dot-${item.type}-${item.url}`}
                      className={cn(
                        "size-1.5 rounded-full bg-white/50",
                        i === safeIndex && "bg-white",
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    stopCardNavigation(e);
                    go(1);
                  }}
                  className="pointer-events-auto inline-flex size-8 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </>
          )}
        </div>
        <div className="flex min-h-[8.5rem] flex-1 flex-col gap-1 border-t border-border/60 px-2 py-2 sm:px-2.5">
          <div className="flex min-h-[1.125rem] items-start">
            {artistName ? (
              <p
                className={cn(
                  "text-xs font-medium leading-snug text-foreground sm:text-[13px]",
                  nameClassName,
                )}
              >
                {artistName}
              </p>
            ) : null}
          </div>
          <div className="flex min-h-[1.125rem] items-start">
            {artwork.title ? (
              <p className={cn(metaLine)}>{artwork.title}</p>
            ) : null}
          </div>
          <div className="flex min-h-[1.125rem] items-start">
            {artwork.medium ? (
              <p className={cn(metaLine)}>{artwork.medium}</p>
            ) : null}
          </div>
          <div className="flex min-h-[1.125rem] items-start">
            {artwork.dimensions ? (
              <p className={cn(metaLine)}>{artwork.dimensions}</p>
            ) : null}
          </div>
          <div className="flex min-h-[1.125rem] items-start">
            {artwork.priceLabel ? (
              <p className="text-xs font-medium leading-snug text-foreground sm:text-[13px]">
                {artwork.priceLabel}
              </p>
            ) : null}
          </div>
        </div>
      </article>
    </Link>
  );
}
