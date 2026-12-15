import type { Metadata } from "next";
import ClientArea from "@/views/ClientArea";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = { ...pageMetadata("es", "clients"), robots: { index: false, follow: false } };

export default function Page() {
  return <ClientArea locale="es" />;
}
