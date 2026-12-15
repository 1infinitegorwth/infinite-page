import { Terms } from "@/views/Legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("es", "terms");

export default function Page() {
  return <Terms locale="es" />;
}
