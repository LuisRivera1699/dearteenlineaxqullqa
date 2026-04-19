"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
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
  const contactoPath = `${base}/contacto`;
  const nosotrosPath = `${base}/nosotros`;
  const isArtistas =
    pathname === artistasPath || pathname?.startsWith(`${artistasPath}/`) === true;
  const isObras =
    pathname === obrasPath || pathname?.startsWith(`${obrasPath}/`) === true;
  const isContacto =
    pathname === contactoPath ||
    pathname?.startsWith(`${contactoPath}/`) === true;
  const isNosotros =
    pathname === nosotrosPath ||
    pathname?.startsWith(`${nosotrosPath}/`) === true;

  return (
    <nav
      className={cn(
        "flex shrink-0 items-center gap-6 text-sm font-medium",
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
      <Link
        href={nosotrosPath}
        className={cn(
          "text-muted-foreground transition hover:text-foreground",
          isNosotros &&
          "text-foreground underline decoration-1 underline-offset-4",
        )}
      >
        Nosotros
      </Link>
      <Link
        href={contactoPath}
        className={cn(
          "text-muted-foreground transition hover:text-foreground",
          isContacto &&
          "text-foreground underline decoration-1 underline-offset-4",
        )}
      >
        Contacto
      </Link>
      {variant === "dearteenlinea" ? (
        <Link
          href="/qullqa-gallery"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "border-border dark:border-input",
          )}
          aria-label="Ir a la galería qullqa"
        >
          Ir a qullqa gallery
        </Link>
      ) : (
        <Link
          href="/dearteenlinea"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "border-border dark:border-input [font-family:var(--font-manrope)]",
          )}
          aria-label="Ir a dearteenlinea"
        >
          Ir a dearteenlinea
        </Link>
      )}
    </nav>
  );
}
