import { z } from "zod";

export const user_managementSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  description: z.string().optional(),
  status: z.string().min(1, "Status wajib diisi"),
  // Tambahkan field lain sesuai kebutuhan
});

export type User_managementInput = z.infer<typeof user_managementSchema>;
