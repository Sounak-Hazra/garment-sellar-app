import { z } from "zod";

export const addressSchema = z.object({
    name: z.string().min(2, { message: "Name is required and must be at least 2 characters." }),
    phone: z.string().length(10, { message: "Phone number must be exactly 10 digits." }),
    street: z.string().min(10, { message: "Street address must be at least 10 characters." }),
    city: z.string().min(2, { message: "City is required." }),
    state: z.string().min(2, { message: "State is required." }),
    zip: z.string().min(5, { message: "ZIP code must be at least 5 characters." }),
    country: z.string().min(2, { message: "Country is required." }),
    alias: z.string().optional(),
})