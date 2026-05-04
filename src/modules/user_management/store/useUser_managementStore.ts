import { create } from "zustand";
import { User_managementInput } from "@/modules/user_management/schema/user_managementSchema";

type User_managementStore = {
  user_managementData: User_managementInput;
  setUser_managementData: (data: Partial<User_managementInput>) => void;
  resetUser_managementData: () => void;
};

const initialUser_managementData: User_managementInput = {
  name: "",
  description: "",
  status: "",
  // Tambahkan default field lain sesuai kebutuhan
};

export const useUser_managementStore = create<User_managementStore>((set) => ({
  user_managementData: initialUser_managementData,
  setUser_managementData: (data) =>
    set((state) => ({
      user_managementData: { ...state.user_managementData, ...data },
    })),
  resetUser_managementData: () =>
    set({
      user_managementData: initialUser_managementData,
    }),
}));
