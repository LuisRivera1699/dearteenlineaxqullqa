"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export type FlowHeaderVariant = "dearteenlinea" | "qullqa-gallery";

type FlowHeaderNavProps = {
  variant: FlowHeaderVariant;
};

export function FlowHeaderNav({ variant }: FlowHeaderNavProps) {
  const pathname = usePathname();
  const base = variant === "dearteenlinea" ? "/dearteenlinea" : "/qullqa-gallery";
  const artistasPath = `${base}/artistas`;
  const obrasPath = `${base}/obras`;
  const isArtistas =
    pathname === artistasPath || pathname?.startsWith(`${artistasPath}/`) === true;
  const isObras =
    pathname === obrasPath || pathname?.startsWith(`${obrasPath}/`) === true;

  return (
    <nav
      className={cn(
        "flex items-center gap-6 text-sm font-medium",
        variant === "qullqa-gallery" && "[font-family:var(--font-manrope)]",
      )}
      aria-label="Secciones del sitio"
    >
      <Link
        href={artistasPath}
        className={cn(
          "text-muted-foreground transition hover:text-foreground",
          isArtistas && "text-foreground underline decoration-1 underline-offset-4",
        )}
      >
        Artistas
      </Link>
      <Link
        href={obrasPath}
        className={cn(
          "text-muted-foreground transition hover:text-foreground",
          isObras && "text-foreground underline decoration-1 underline-offset-4",
        )}
      >
        Obras
      </Link>
    </nav>
  );
}
