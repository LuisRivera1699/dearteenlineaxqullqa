import { DearteenlineaLogo } from "@/components/dearteenlinea-logo";
import { FlowHeader } from "@/components/flow-header";
import { FlowHeroBanner } from "@/components/flow-hero-banner";
import { flowHeroImages } from "@/lib/flow-hero-assets";

export default function DearteenlineaPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <FlowHeader variant="dearteenlinea" />
      <main className="flex flex-1 flex-col">
        <FlowHeroBanner
          imagePriority
          imageSrc={flowHeroImages.dearteenlinea}
          imageAlt="Vista interior de galería con gran obra pictórica"
          title={
            <>
              <span className="sr-only">Galería dearteenlinea</span>
              <DearteenlineaLogo
                priority
                inverted
                className="h-14 w-auto md:h-16 lg:h-[4.25rem]"
              />
            </>
          }
          description="Galería en línea con obras curadas: artistas consolidados, emergentes y mercado secundario. La curaduría de dearteenlinea prioriza la calidad para visitantes y coleccionistas."
        />
      </main>
    </div>
  );
}
