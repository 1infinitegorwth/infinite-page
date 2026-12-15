import Network from "@/views/Network";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("es", "network");

export default function Page() {
  return <Network locale="es" />;
}
