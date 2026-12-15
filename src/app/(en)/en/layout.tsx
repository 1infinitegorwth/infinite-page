import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { rootMetadata } from "@/lib/seo";
import "../../globals.css";

export const metadata: Metadata = rootMetadata();

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="en">{children}</Shell>;
}
