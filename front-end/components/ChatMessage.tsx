"use client";

import { Citation } from "@/lib/types";
import CitationBadge from "./CitationBadge";
import SourceCard from "./SourceCard";

export default function ChatMessage({
  content,
  citations,
  onCitationClick,
}: {
  content: string;
  citations: Citation[];
  onCitationClick: (c: Citation) => void;
}) {
  return (
    <div
      className=" w-full max-w-3xl rounded-2xl bg-[#121821] border border-white/10 px-4 py-4 sm:px-5 sm:py-4 shadow-sm motion-safe:animate-fadeIn"
    >
      {/* Answer text */}
      <p
        className=" whitespace-pre-wrap text-sm sm:text-base leading-relaxed text-[#E5E7EB]"
      >
        {content}
        <span
          className=" inline-block w-2 align-middle text-blue-400 animate-pulse"
        >
          ▍
        </span>
      </p>

      {/* Citation badges */}
      {citations.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 ">
          {citations.map((c) => (
            <CitationBadge
              key={c.id}
              citation={c}
              onClick={() => onCitationClick(c)}
            />
          ))}
        </div>
      )}

      {/* Source cards */}
      {citations.length > 0 && (
        <div
          className=" mt-4 grid grid-cols-1 gap-2 hover:cursor-pointer"
        >
          {citations.map((c) => (
            <SourceCard
              key={c.id}
              citation={c}
              onClick={() => onCitationClick(c)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
