import { DearteenlineaCatalogPromo } from "@/components/dearteenlinea-catalog-promo";

export default function DearteenlineaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <DearteenlineaCatalogPromo />
    </>
  );
}
