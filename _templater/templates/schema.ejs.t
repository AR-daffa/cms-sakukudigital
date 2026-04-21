---
to: src/modules/<%= name %>/schema/<%= name %>Schema.ts
---
import { z } from "zod";

export const <%= name %>Schema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  description: z.string().optional(),
  status: z.string().min(1, "Status wajib diisi"),
  // Tambahkan field lain sesuai kebutuhan
});

export type <%= Name %>Input = z.infer<typeof <%= name %>Schema>;
