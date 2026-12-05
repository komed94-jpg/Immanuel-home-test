import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { PageMenuEffects } from "./PageMenuEffects";
import actions from "./PublicActions.module.css";

type LayoutProps = {
  children: ReactNode;
  className?: string;
  polished?: boolean;
};

export function Layout({ children, className, polished = false }: LayoutProps) {
  return (
    <>
      <Nav />
      <main
        className={[className, polished && actions.actions].filter(Boolean).join(" ") || undefined}
        data-public-ui={polished || undefined}
      ><PageMenuEffects />{children}</main>
    </>
  );
}
