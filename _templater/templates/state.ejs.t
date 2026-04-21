---
to: src/modules/<%= name %>/store/use<%= Name %>Store.ts
---
import { create } from "zustand";
import { <%= Name %>Input } from "@/modules/<%= name %>/schema/<%= name %>Schema";

type <%= Name %>Store = {
  <%= name %>Data: <%= Name %>Input;
  set<%= Name %>Data: (data: Partial<<%= Name %>Input>) => void;
  reset<%= Name %>Data: () => void;
};

const initial<%= Name %>Data: <%= Name %>Input = {
  name: "",
  description: "",
  status: "",
  // Tambahkan default field lain sesuai kebutuhan
};

export const use<%= Name %>Store = create<<%= Name %>Store>((set) => ({
  <%= name %>Data: initial<%= Name %>Data,
  set<%= Name %>Data: (data) =>
    set((state) => ({
      <%= name %>Data: { ...state.<%= name %>Data, ...data },
    })),
  reset<%= Name %>Data: () =>
    set({
      <%= name %>Data: initial<%= Name %>Data,
    }),
}));
