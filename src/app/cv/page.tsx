import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/page-banner";
import { PdfReader } from "./pdf-reader";

export const metadata: Metadata = {
  title: "Curriculum Vitae | Eko Samuel",
  description: "View Eko Samuel’s curriculum vitae.",
};

export default function CvPage() {
  return (
    <main id="main-content">
      <PageBanner title="Curriculum Vitae" />
      <PdfReader />
    </main>
  );
}
