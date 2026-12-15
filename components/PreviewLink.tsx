import Link from "next/link";
import type { ComponentProps } from "react";

// This comparison build only contains home variants. Send public destinations
// directly to the church instead of prefetching a preview RSC across origins.
export default function PreviewLink({ href, ...props }: ComponentProps<typeof Link>) {
  if (typeof href === "string" && href.startsWith("/") && href !== "/" && !href.startsWith("/preview/")) {
    return <Link {...props} href={`https://immanuelway.church${href}`} prefetch={false} />;
  }
  return <Link {...props} href={href} />;
}
