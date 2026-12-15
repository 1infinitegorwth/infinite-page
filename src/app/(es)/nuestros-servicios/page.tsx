import Services from "@/views/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("es", "services");

export default function Page() {
  return <Services locale="es" />;
}
