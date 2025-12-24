"use client";

import { Citation } from "@/lib/types";

export default function SourceCard({
  citation,
  onClick,
}: {
  citation: Citation;
  onClick: () => void;
}) {
  const isPdf = citation.type === "pdf";

  return (
    <div onClick={onClick} className="cursor-pointer rounded-xl border border-white/10 bg-[#0B0F14] px-3 py-3 transition hover:bg-white/5 active:scale-[0.98]">
      <div className="truncate text-sm font-medium text-[#E5E7EB]">
        {citation.source}
      </div>

      <div className="mt-1 text-xs text-gray-400">
        {isPdf ? `PDF document · Page ${citation.page}` : "Web source"}
      </div>
    </div>
  );
}
