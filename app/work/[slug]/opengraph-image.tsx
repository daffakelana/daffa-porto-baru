// app/work/[slug]/opengraph-image.tsx
import { ImageResponse } from "next/og";
import { getProject } from "@/lib/api/project";
import { mapSeo } from "@/lib/project-detail";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const data = await getProject(params.slug);
  const seo = mapSeo(data, "en");

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%", width: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: 80, background: "#fff",
        }}
      >
        <div style={{ fontSize: 28, color: "#6b7280" }}>{data.project.company}</div>
        <div style={{ fontSize: 64, lineHeight: 1.15, color: "#111827" }}>
          {seo.title}
        </div>
        <div style={{ fontSize: 28, color: "#6b7280" }}>
          Daffa Putra Pratama · {data.project.year}
        </div>
      </div>
    ),
    size,
  );
}