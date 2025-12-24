"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import { Citation } from "@/lib/types";
import { parseSSE } from "@/lib/sseParser";
import { useUIStore } from "@/store/useUIStore";

import ChatInput from "@/components/ChatInput";
import ChatMessage from "@/components/ChatMessage";
import ToolSteps from "@/components/ToolSteps";
import AnimatedLayout from "@/components/AnimatedLayout";

const PDFViewer = dynamic(() => import("@/components/PDFViewer"), { ssr: false });

export default function Page() {
  const [answer, setAnswer] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  const [citations, setCitations] = useState<Citation[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const openPdf = useUIStore((s) => s.openPdf);
  const setChatScrollTop = useUIStore((s) => s.setChatScrollTop);

  function ask(question: string) {
    setHasSearched(true);
    setAnswer("");
    setTools([]);
    setCitations([]);

    const es = new EventSource(
      `http://localhost:8000/stream?question=${encodeURIComponent(question)}`
    );

    es.onmessage = (e) => {
      const event = parseSSE(e.data);
      if (event.type === "tool") setTools((prev) => [...prev, event.payload]);
      if (event.type === "text") setAnswer((prev) => prev + event.payload);
      if (event.type === "citations") setCitations(event.payload);
      if (event.type === "done") es.close();
    };

    es.onerror = () => es.close();
  }

  function handleCitationClick(citation: Citation) {
    if (citation.type === "web") window.open(citation.source, "_blank");
    else openPdf(citation);
  }

  return (
    <AnimatedLayout
      chat={
        <div
          className={`flex h-full flex-col ${hasSearched ? "gap-4 px-3 py-4 sm:px-4 sm:py-6" : "items-center justify-center px-4"}`}
          onScroll={(e) => setChatScrollTop(e.currentTarget.scrollTop)}
        >
          {!hasSearched && (
            <div className="mb-6 text-center">
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Flexity
              </h1>
              <p className="mt-2 text-sm text-gray-400">
                AI search with citations
              </p>
            </div>
          )}

          {hasSearched && <ToolSteps steps={tools} />}

          {hasSearched && (
            <ChatMessage
              content={answer}
              citations={citations}
              onCitationClick={handleCitationClick}
            />
          )}

          <div className={hasSearched ? "mt-auto w-full" : "w-full max-w-xl"}>
            <ChatInput onSend={ask} />
          </div>
        </div>
      }
      pdf={<PDFViewer />}
    />
  );
}
