import { create } from "zustand";
import { OcrInput } from "@/modules/ocr/schema/ocrSchema";

type OcrStore = {
  ocrData: OcrInput;
  setOcrData: (data: Partial<OcrInput>) => void;
  resetOcrData: () => void;
};

const initialOcrData: OcrInput = {
  name: "",
  description: "",
  status: "",
  // Tambahkan default field lain sesuai kebutuhan
};

export const useOcrStore = create<OcrStore>((set) => ({
  ocrData: initialOcrData,
  setOcrData: (data) =>
    set((state) => ({
      ocrData: { ...state.ocrData, ...data },
    })),
  resetOcrData: () =>
    set({
      ocrData: initialOcrData,
    }),
}));
