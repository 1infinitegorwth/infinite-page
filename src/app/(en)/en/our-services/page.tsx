import Services from "@/views/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "services");

export default function Page() {
  return <Services locale="en" />;
}
