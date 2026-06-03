import mongoose from "mongoose";
import { NextResponse } from "next/server";
import orderModels from "@/models/order.models";
import connectDb from "@/dbConnect/connect";
import { DELIVERED_ORDER, REFUNDED, RETURN_INICIATED, RETURNED_ORDER } from "@/constant";

export async function POST(request) {
    try {
        await connectDb();
        const { orderId } = await request.json();

        if (!orderId) {
            return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
        }

        const order = await orderModels.findById(orderId);

        if (!order) {
            return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
        }

        if (order.orderStatus !== RETURN_INICIATED) {
            return NextResponse.json({ success: false, error: "Order is not eligible for return" }, { status: 400 });
        }

        order.orderStatus = RETURNED_ORDER;
        order.paymentStatus = REFUNDED
        order.isReturnable = false; // Assuming you want to disable further returns after this point
        order.canclable = false; // Assuming you want to disable cancellations after this point4
        order.isRefundable = false
        await order.save();

        return NextResponse.json({ success: true, message: "Return request submitted successfully" });

    } catch (error) {
        console.error("Error processing return order:", error);
        return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
    }
}