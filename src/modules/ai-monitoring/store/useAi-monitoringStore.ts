import { create } from "zustand";
import { Ai-monitoringInput } from "@/modules/ai-monitoring/schema/ai-monitoringSchema";

type Ai-monitoringStore = {
  ai-monitoringData: Ai-monitoringInput;
  setAi-monitoringData: (data: Partial<Ai-monitoringInput>) => void;
  resetAi-monitoringData: () => void;
};

const initialAi-monitoringData: Ai-monitoringInput = {
  name: "",
  description: "",
  status: "",
  // Tambahkan default field lain sesuai kebutuhan
};

export const useAi-monitoringStore = create<Ai-monitoringStore>((set) => ({
  ai-monitoringData: initialAi-monitoringData,
  setAi-monitoringData: (data) =>
    set((state) => ({
      ai-monitoringData: { ...state.ai-monitoringData, ...data },
    })),
  resetAi-monitoringData: () =>
    set({
      ai-monitoringData: initialAi-monitoringData,
    }),
}));
