import { create } from "zustand";
import { AnalisisInput } from "@/modules/analisis/schema/analisisSchema";

type AnalisisStore = {
  analisisData: AnalisisInput;
  setAnalisisData: (data: Partial<AnalisisInput>) => void;
  resetAnalisisData: () => void;
};

const initialAnalisisData: AnalisisInput = {
  name: "",
  description: "",
  status: "",
  // Tambahkan default field lain sesuai kebutuhan
};

export const useAnalisisStore = create<AnalisisStore>((set) => ({
  analisisData: initialAnalisisData,
  setAnalisisData: (data) =>
    set((state) => ({
      analisisData: { ...state.analisisData, ...data },
    })),
  resetAnalisisData: () =>
    set({
      analisisData: initialAnalisisData,
    }),
}));
