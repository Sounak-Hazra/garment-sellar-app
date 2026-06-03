import { z } from "zod";

export const userLoginSchema = z.object({
  phone: z
    .string({
      required_error: "Phone number is required",
    })
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number can't be longer than 15 digits")
    .regex(/^[0-9]+$/, "Phone number must contain only digits"),
});
