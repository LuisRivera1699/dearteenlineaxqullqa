import Link from "next/link";

import { DearteenlineaLogo } from "@/components/dearteenlinea-logo";
import {
  FlowHeaderNav,
  type FlowHeaderVariant,
} from "@/components/flow-header-nav";
import { QullqaWordmark } from "@/components/qullqa-wordmark";

export type { FlowHeaderVariant };

type FlowHeaderProps = {
  variant: FlowHeaderVariant;
};

export function FlowHeader({ variant }: FlowHeaderProps) {
  if (variant === "dearteenlinea") {
    return (
      <header className="shrink-0 border-b border-border/70 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:h-16 md:px-6">
          <Link
            href="/dearteenlinea"
            className="inline-flex shrink-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Inicio dearteenlinea"
          >
            <DearteenlineaLogo priority alt="" />
          </Link>
          <FlowHeaderNav variant={variant} />
        </div>
      </header>
    );
  }

  return (
    <header className="shrink-0 border-b border-border/70 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:h-16 md:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 md:gap-x-3">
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
        <FlowHeaderNav variant={variant} />
      </div>
    </header>
  );
}
