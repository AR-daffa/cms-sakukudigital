import { create } from "zustand";
import { DashboardInput } from "@/modules/dashboard/schema/dashboardSchema";

type DashboardStore = {
  dashboardData: DashboardInput;
  setDashboardData: (data: Partial<DashboardInput>) => void;
  resetDashboardData: () => void;
};

const initialDashboardData: DashboardInput = {
  name: "",
  description: "",
  status: "",
  // Tambahkan default field lain sesuai kebutuhan
};

export const useDashboardStore = create<DashboardStore>((set) => ({
  dashboardData: initialDashboardData,
  setDashboardData: (data) =>
    set((state) => ({
      dashboardData: { ...state.dashboardData, ...data },
    })),
  resetDashboardData: () =>
    set({
      dashboardData: initialDashboardData,
    }),
}));
