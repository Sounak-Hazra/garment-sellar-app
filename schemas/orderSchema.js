import { z } from "zod";
import { PENDING_ORDER, PACKAGED_ORDER, SHIPPED_ORDER, DISPATCHED_ORDER, DELIVERED_ORDER, REFUNDED, CANCELLED_ORDER, PAYMENT_METHODS } from "@/constant";
import { PENDING, PAID, FAILED } from "@/constant";

export const orderSchema = z.object({
  userId: z.string().min(1, "User ID is required").or(z.object({})),

  products: z.array(
    z.object({
      _id: z.string().min(1, "Product ID is required").or(z.object({})),
      quantity: z.number().min(1, "Quantity must be at least 1"),
      size: z.string().optional(),
      color: z.string().optional(),
    })
  ),

  totalAmount: z.number().min(0, "Total amount is required"),

  shippingAddress: z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().min(10, "Phone must be at least 10 digits"),
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    zip: z.string().min(1),
    country: z.string().min(1),
  }),

  paymentMethod: z.enum(PAYMENT_METHODS),
  paymentStatus: z.enum([PENDING, PAID, FAILED, REFUNDED]).optional().default("pending"),
  orderStatus: z.enum([ PENDING_ORDER, PACKAGED_ORDER, SHIPPED_ORDER, DISPATCHED_ORDER, DELIVERED_ORDER, CANCELLED_ORDER ]).optional().default("processing"),
  confimedByUser: z.boolean().optional().default(false),
});
