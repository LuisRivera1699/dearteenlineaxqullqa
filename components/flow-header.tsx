import Link from "next/link";

import { DearteenlineaLogo } from "@/components/dearteenlinea-logo";
import {
  FlowHeaderNav,
  type FlowHeaderVariant,
} from "@/components/flow-header-nav";
import { FlowHeaderSearch } from "@/components/flow-header-search";
import { QullqaWordmark } from "@/components/qullqa-wordmark";
import { mockArtistsDearteenlinea, mockArtistsQullqaGallery } from "@/lib/mock-artists";
import { mockArtworksDearteenlinea } from "@/lib/mock-artworks-dearteenlinea";
import { mockArtworksQullqaGallery } from "@/lib/mock-artworks-qullqa-gallery";

export type { FlowHeaderVariant };

type FlowHeaderProps = {
  variant: FlowHeaderVariant;
};

export function FlowHeader({ variant }: FlowHeaderProps) {
  if (variant === "dearteenlinea") {
    return (
      <header className="relative z-50 shrink-0 border-b border-border/70 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:h-16 md:gap-4 md:px-6">
          <Link
            href="/dearteenlinea"
            className="inline-flex shrink-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Inicio dearteenlinea"
          >
            <DearteenlineaLogo priority alt="" />
          </Link>
          <div className="flex min-w-0 flex-1 items-center justify-between gap-3 overflow-visible md:gap-4">
            <FlowHeaderSearch
              variant={variant}
              artists={mockArtistsDearteenlinea}
              artworks={mockArtworksDearteenlinea}
            />
            <FlowHeaderNav variant={variant} />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="relative z-50 shrink-0 border-b border-border/70 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:h-16 md:gap-4 md:px-6">
        <div className="flex min-w-0 shrink-0 flex-wrap items-center gap-x-2.5 gap-y-1 md:gap-x-3">
          <Link
            href="/qullqa-gallery"
            className="inline-flex min-w-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Inicio qullqa gallery"
          >
            <span className="inline-flex" aria-hidden>
              <QullqaWordmark className="text-xl md:text-2xl" />
            </span>
          </Link>
          <span className="text-muted-foreground [font-family:var(--font-manrope)] text-xs font-normal md:text-sm">
            by
          </span>
          <Link
            href="/dearteenlinea"
            className="inline-flex shrink-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Inicio dearteenlinea"
          >
            <DearteenlineaLogo
              className="h-9 shrink-0 opacity-90 md:h-10"
              alt=""
            />
          </Link>
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-between gap-3 overflow-visible md:gap-4">
          <FlowHeaderSearch
            variant={variant}
            artists={mockArtistsQullqaGallery}
            artworks={mockArtworksQullqaGallery}
          />
          <FlowHeaderNav variant={variant} />
        </div>
      </div>
    </header>
  );
}
