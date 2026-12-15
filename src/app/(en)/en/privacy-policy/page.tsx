import { Privacy } from "@/views/Legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "privacy");

export default function Page() {
  return <Privacy locale="en" />;
}
