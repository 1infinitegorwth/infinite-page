import { Terms } from "@/views/Legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "terms");

export default function Page() {
  return <Terms locale="en" />;
}
