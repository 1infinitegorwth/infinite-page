import Contact from "@/views/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("es", "contact");

export default function Page() {
  return <Contact locale="es" />;
}
