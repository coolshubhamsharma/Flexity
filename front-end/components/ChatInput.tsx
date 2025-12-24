"use client";

import { useState } from "react";

export default function ChatInput({
  onSend,
}: {
  onSend: (text: string) => void;
}) {
  const [value, setValue] = useState("");

  function send() {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  }

  return (
    <div
      className="sticky bottom-0 w-full bg-[#0B0F14]/90 backdrop-blur border-t border-white/10 px-3 py-3 sm:px-4
      "
    >
      <div className="mx-auto flex max-w-3xl items-center gap-2">
        <input
          className=" flex-1 rounded-xl bg-[#121821] px-4 py-3 text-sm sm:text-base text-[#E5E7EB]  placeholder:text-gray-400  border border-white/10  focus:outline-none  focus:ring-2 focus:ring-blue-500/40  transition"
          placeholder="Ask a question…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />

        <button
          onClick={send}
          className=" rounded-xl px-4 py-3 text-sm sm:text-base font-medium bg-blue-600 text-white hover:bg-blue-500 active:scale-[0.97] transition disabled:opacity-50 hover:cursor-pointer"
          disabled={!value.trim()}
        >
          Search
        </button>
      </div>
    </div>
  );
}
