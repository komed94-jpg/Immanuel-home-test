import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/legacy-pages/index";
import "./variations.css";

const editions = new Map([
  ["cutoff-ai", "Cutoff AI"],
  ["imagegen", "ImageGen"],
  ["impeccable", "Impeccable"],
  ["unslop", "Unslop"],
  ["ui-ux-pro-max", "UI UX Pro Max"],
  ["frontend-design", "Frontend Design"],
  ["taste", "Taste Skill"],
  ["emil", "Emil Kowalski"],
  ["feel-better", "Make Interfaces Feel Better"],
]);

type Props = { params: Promise<{ design: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Array.from(editions.keys(), design => ({ design }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { design } = await params;
  return {
    title: editions.get(design) + " | 임마누엘교회",
    robots: { index: false, follow: false },
  };
}

export default async function Preview({ params }: Props) {
  const { design } = await params;
  if (!editions.has(design)) notFound();
  return <HomeView design={design} />;
}
