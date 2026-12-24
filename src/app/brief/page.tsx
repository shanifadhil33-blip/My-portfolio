import type { Metadata } from "next";
import BriefForm from "@/components/BriefForm";
import { shareMeta } from "@/lib/site";

export const metadata: Metadata = {
  title: "Send a Project Brief",
  description:
    "Send Adhil Shanif a project brief: what you need built and your timeline. Replies by email within 24 hours.",
  alternates: { canonical: "/brief" },
  ...shareMeta("Send a Project Brief", "What you need built and your timeline. Replies by email within 24 hours.", "/brief"),
};

export default function BriefPage() {
  return (
    <main className="page-enter weave flex flex-1 flex-col px-4 py-12 sm:px-6 sm:py-20">
      <div className="slip zone-light mx-auto w-full max-w-2xl">
        <BriefForm />
      </div>
    </main>
  );
}
