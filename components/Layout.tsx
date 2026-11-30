import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";

type LayoutProps = {
  children: ReactNode;
  className?: string;
};

export function Layout({ children, className }: LayoutProps) {
  return (
    <>
      <Nav />
      <main className={className}>{children}</main>
    </>
  );
}
