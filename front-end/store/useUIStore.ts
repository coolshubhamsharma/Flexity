import { create } from "zustand";
import { Citation } from "@/lib/types";

type UIState = {
  isPdfOpen: boolean;
  activeCitation: Citation | null;
  chatScrollTop: number;

  openPdf: (citation: Citation) => void;
  closePdf: () => void;

  setChatScrollTop: (value: number) => void;
};

export const useUIStore = create<UIState>((set) => ({
  isPdfOpen: false,
  activeCitation: null,
  chatScrollTop: 0,

  openPdf: (citation) =>
    set({
      isPdfOpen: true,
      activeCitation: citation,
    }),

  closePdf: () =>
    set({
      isPdfOpen: false,
      activeCitation: null,
    }),

  setChatScrollTop: (value) =>
    set({
      chatScrollTop: value,
    }),
}));
