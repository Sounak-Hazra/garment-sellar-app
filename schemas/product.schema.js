import { z } from "zod";

export const tshirtSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters")
    .trim(),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be at most 1000 characters")
    .trim(),

  images: z
    .array(z.string().url("Image must be a valid URL"))
    .min(1, "At least one image is required"),

  sizes: z
    .array(z.string())
    .default(["M"]),

  colors: z
    .array(z.string())
    .default([]),

  price: z
    .number({ required_error: "Price is required" })
    .nonnegative("Price must be positive"),
  
  mrp: z
    .number({ required_error: "MRP is required" })
    .nonnegative("MRP must be positive"),
  off: z
    .number()
    .nonnegative("Discount must be positive")
    .default(0),
  stock: z
    .number()
    .nonnegative()
    .default(0),

  category: z
    .string()
    .optional()
    .default("Men"),
  
  skuId: z
    .string()
    .min(1, "SKU ID is required")
    .max(100, "SKU ID must be at most 100 characters")
    .trim(),
  
  isFeatured: z
    .boolean()
    .default(false),
});
