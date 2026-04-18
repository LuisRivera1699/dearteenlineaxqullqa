"use client";

import Link from "next/link";

import { ArtworkMediaViewer } from "@/components/artwork-media-viewer";
import type { Artwork } from "@/lib/types/artwork";
import { cn } from "@/lib/utils";

export type ArtworkCardProps = {
  artwork: Artwork;
  artistName: string;
  href: string;
  nameClassName?: string;
};

const metaLine =
  "text-xs leading-snug text-muted-foreground sm:text-[13px]";

export function ArtworkCard({
  artwork,
  artistName,
  href,
  nameClassName,
}: ArtworkCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full min-w-0 w-full max-w-full flex-col rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <article className="flex h-full min-w-0 w-full max-w-full flex-col overflow-hidden rounded-lg border border-border/80 bg-card transition hover:border-border hover:shadow-sm">
        <ArtworkMediaViewer
          artwork={artwork}
          stopNavigationOnControls
          className="w-full max-w-full"
          imageSizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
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
