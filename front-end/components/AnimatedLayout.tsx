"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode, useEffect, useRef } from "react";
import { useUIStore } from "@/store/useUIStore";

export default function AnimatedLayout({
  chat,
  pdf,
}: {
  chat: ReactNode;
  pdf: ReactNode;
}) {
  const isPdfOpen = useUIStore((s) => s.isPdfOpen);
  const chatScrollTop = useUIStore((s) => s.chatScrollTop);

  const chatRef = useRef<HTMLDivElement>(null);

  // Restore chat scroll position when closing PDF
  useEffect(() => {
    if (!isPdfOpen && chatRef.current) {
      chatRef.current.scrollTop = chatScrollTop;
    }
  }, [isPdfOpen, chatScrollTop]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0B0F14]">
      <div className="flex h-full flex-col md:flex-row">
        {/* CHAT AREA */}
        <motion.div
          ref={chatRef}
          layout
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className={`h-full overflow-y-auto bg-[#0B0F14] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent
            ${
              isPdfOpen
                ? "w-full md:w-[60%]"
                : "w-full"
            }
          `}
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 py-6">
            {chat}
          </div>
        </motion.div>

        {/* PDF VIEWER */}
        <AnimatePresence>
          {isPdfOpen && (
            <motion.div
              initial={{ x: "100%", opacity: 0, scale: 0.97 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: "100%", opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="fixed inset-0 z-40 bg-[#121821] border-l border-white/10 md:static md:z-auto md:w-[40%] md:h-full shadow-2xl"
            >
              {pdf}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
