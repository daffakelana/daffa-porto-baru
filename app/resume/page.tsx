import type { Metadata } from "next";

import { ResumeView } from "@/components/ResumeView";

export const metadata: Metadata = {
  title: "Resume — Daffa Putra Pratama, UI Engineer",
  description:
    "Skills, experience, and projects of Daffa Putra Pratama, a UI Engineer and frontend developer based in Bandung, Indonesia.",
};

export default function ResumePage() {
  return <ResumeView />;
}
