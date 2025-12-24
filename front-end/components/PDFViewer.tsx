"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { useUIStore } from "@/store/useUIStore";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function PDFViewer() {
  const citation = useUIStore((s) => s.activeCitation);
  const closePdf = useUIStore((s) => s.closePdf);

  const [offset, setOffset] = useState(0);
  const [scale, setScale] = useState(1.1);
  const [numPages, setNumPages] = useState<number | null>(null);

  if (!citation || citation.type !== "pdf") return null;

  const basePage = citation.page || 1;
  const page = Math.max(1, basePage + offset);

  return (
    <div className="h-full flex flex-col bg-[#121821] text-[#E5E7EB]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <strong className="truncate text-sm font-medium">{citation.source}</strong>
        <button onClick={closePdf} className="text-gray-400 hover:text-white transition">
          ✕
        </button>
      </div>

      {/* PDF */}
      <div className="flex-1 overflow-auto px-3 py-4">
        <Document
          file={`http://localhost:8000/pdf-proxy?url=${encodeURIComponent(citation.source)}`}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          loading={<div className="text-sm text-gray-400">Loading PDF…</div>}
        >
          <Page pageNumber={page} scale={scale} />
        </Document>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-3 border-t border-white/10 bg-[#0B0F14]">
        <button onClick={() => setOffset((o) => Math.max(o - 1, -(basePage - 1)))} className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-sm transition">
          ◀
        </button>

        <span className="text-xs sm:text-sm text-gray-300">
          Page {page}{numPages ? ` / ${numPages}` : ""}
        </span>

        <button onClick={() => setOffset((o) => (numPages ? Math.min(o + 1, numPages - basePage) : o + 1))} className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-sm transition">
          ▶
        </button>

        <button onClick={() => setScale((s) => s + 0.1)} className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-sm transition">
          ＋
        </button>

        <button onClick={() => setScale((s) => Math.max(0.8, s - 0.1))} className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-sm transition">
          −
        </button>
      </div>
    </div>
  );
}
