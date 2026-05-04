import { z } from "zod";

export const ocrSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  description: z.string().optional(),
  status: z.string().min(1, "Status wajib diisi"),
  // Tambahkan field lain sesuai kebutuhan
});

export type OcrInput = z.infer<typeof ocrSchema>;
