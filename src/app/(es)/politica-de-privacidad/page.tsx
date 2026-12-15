import { Privacy } from "@/views/Legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("es", "privacy");

export default function Page() {
  return <Privacy locale="es" />;
}
