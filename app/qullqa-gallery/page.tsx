import { FlowHeader } from "@/components/flow-header";
import { FlowHeroBanner } from "@/components/flow-hero-banner";
import { QullqaProductsSection } from "@/components/qullqa-products-section";
import { flowHeroImages } from "@/lib/flow-hero-assets";

export default function QullqaGalleryPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <FlowHeader variant="qullqa-gallery" />
      <main className="flex flex-1 flex-col">
        <FlowHeroBanner
          imagePriority
          imageSrc={flowHeroImages.qullqaGallery}
          imageAlt="Espacio creativo y materiales de arte"
          title={
            <span className="text-2xl font-medium leading-snug tracking-tight text-white [font-family:var(--font-manrope)] normal-case md:text-3xl">
              qullqa gallery
            </span>
          }
          description="Espacio público donde los artistas que usan Qullqa pueden mostrar obras a cualquier visitante. Qullqa es también la plataforma con la que artistas y coleccionistas gestionan y dan valor a sus piezas."
          cta={{ label: "Ir a qullqa", href: "https://qulqa.art" }}
        />
        <QullqaProductsSection />
      </main>
    </div>
  );
}
