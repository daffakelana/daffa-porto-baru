import { ImageResponse } from "next/og";
import { getProject } from "@/lib/api/project";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project cover";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getProject(slug).catch(() => null);

  const project = data?.project;
  const title = project?.title_en ?? "Daffa Putra Pratama";
  const company = project?.company ?? "";
  const year = project?.year ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F8F8F8",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#FC5F15" }}>
          {[company, year].filter(Boolean).join(" • ")}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 70 ? 56 : 68,
            lineHeight: 1.2,
            color: "#151515",
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#6B6B6B" }}>
          daffaputra.com
        </div>
      </div>
    ),
    size
  );
}