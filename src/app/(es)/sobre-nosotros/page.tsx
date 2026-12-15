import About from "@/views/About";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("es", "about");

export default function Page() {
  return <About locale="es" />;
}
