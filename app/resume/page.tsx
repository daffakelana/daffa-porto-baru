import type { Metadata } from "next";

import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "Resume — Daffa Putra Pratama",
  description:
    "UI/UX designer who also codes. Education, leadership, and work experience.",
};

export default function ResumePage() {
  return <ResumeView />;
}