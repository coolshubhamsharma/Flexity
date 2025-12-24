"use client";

const ICONS: Record<string, string> = {
  searching_web: "🔍",
  refining_search_for_pdfs: "🔎",
  fetching_pdf_documents: "📄",
  extracting_pdf_content: "📑",
  analyzing_sources: "🧠",
  analyzing_web_content: "🌐",
  using_web_sources: "🌍",
};

export default function ToolSteps({ steps }: { steps: string[] }) {
  if (steps.length === 0) return null;

  return (
    <div className="mt-2 space-y-1 text-xs sm:text-sm text-gray-400">
      {steps.map((step, idx) => (
        <div key={idx} className="flex items-center gap-2 rounded-md px-2 py-1 bg-white/5 border border-white/10 motion-safe:animate-fadeIn">
          <span className="shrink-0">{ICONS[step] ?? "⚙️"}</span>
          <span className="capitalize tracking-wide">{step.replace(/_/g, " ")}</span>
        </div>
      ))}
    </div>
  );
}
