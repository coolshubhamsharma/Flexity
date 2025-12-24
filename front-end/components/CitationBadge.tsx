"use client";

import { Citation } from "@/lib/types";

export default function CitationBadge({
  citation,
  onClick,
}: {
  citation: Citation;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      title={citation.type === "pdf" ? `PDF source (page ${citation.page})` : "Web source"}
      className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/30 hover:bg-blue-500/25 active:scale-95 transition-all duration-200 hover:cursor-pointer"
    >
      {citation.id}
    </button>
  );
}
