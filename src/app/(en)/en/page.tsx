import Home from "@/views/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <Home locale="en" />;
}
