import Network from "@/views/Network";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "network");

export default function Page() {
  return <Network locale="en" />;
}
