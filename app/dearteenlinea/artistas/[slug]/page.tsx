import Link from "next/link";

import { FlowHeader } from "@/components/flow-header";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DearteenlineaArtistPlaceholderPage({
  params,
}: PageProps) {
  await params;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <FlowHeader variant="dearteenlinea" />
      <main className="flex flex-1 flex-col px-4 py-16 md:px-6">
        <div className="mx-auto max-w-lg text-center">
          <p className="text-muted-foreground">
            Ficha del artista — próximamente.
          </p>
          <Link
            href="/dearteenlinea/artistas"
            className="mt-8 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Volver a artistas
          </Link>
        </div>
      </main>
    </div>
  );
}
