import { ArtworkCatalog } from "@/components/artwork-catalog";
import { FlowHeader } from "@/components/flow-header";
import { mockArtistsDearteenlinea } from "@/lib/mock-artists";
import { mockArtworksDearteenlinea } from "@/lib/mock-artworks-dearteenlinea";

export default function DearteenlineaObrasPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <FlowHeader variant="dearteenlinea" />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
          <ArtworkCatalog
            title={
              <h1 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                Obras curadas
              </h1>
            }
            artworks={mockArtworksDearteenlinea}
            artists={mockArtistsDearteenlinea}
            basePath="/dearteenlinea"
            flow="dearteenlinea"
          />
        </div>
      </main>
    </div>
  );
}
