import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getProject } from "@/lib/api/project";
import { pickOgImage } from "@/lib/project-detail";
import { ProjectDetailView } from "@/components/ProjectDetailView";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const data = await getProject(slug).catch(() => null);
  if (!data?.project) return { title: "Page Not Found" };

  const { project } = data;
  const title = `${project.title_en} — Daffa Putra Pratama`;
  const description = project.description_en ?? undefined;
  const image = pickOgImage(data);
  const url = `/work/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Daffa Putra Pratama",
      images: image
        ? [{ url: image.url, width: image.width, height: image.height, alt: project.title_en }]
        : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image.url] : undefined,
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;

  const data = await getProject(slug);
  if (!data?.project) notFound();

  return <ProjectDetailView data={data} />;
}