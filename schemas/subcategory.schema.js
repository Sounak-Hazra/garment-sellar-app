import { z } from "zod";

export const subcategorySchema = z.object({
    name: z.string().min(2).max(100),
    description: z.string().min(5).max(500),
    category: z.string().min(2).max(100),
    alias: z.string().min(2).max(100),
});