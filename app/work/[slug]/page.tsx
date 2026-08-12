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
  const cover = pickOgImage(data); // sudah difilter raster
  console.log("COVER:", cover);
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
      ...(cover ? { images: [{ ...cover, alt: project.title_en }] } : {}),
    },
      twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;

  const data = await getProject(slug);
  if (!data?.project) notFound();

  return <ProjectDetailView data={data} />;
}