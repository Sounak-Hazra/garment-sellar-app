import mongoose from "mongoose";
import { NextResponse } from "next/server";
import orderModels from "@/models/order.models";
import connectDb from "@/dbConnect/connect";
import { DELIVERED_ORDER, RETURN_INICIATED } from "@/constant";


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

        if (!order.isReturnable) {
            return NextResponse.json({ success: false, error: "Order is not eligible for return" }, { status: 400 });
        }

        if (order.orderStatus !== DELIVERED_ORDER) {
            return NextResponse.json({ success: false, error: "Order is not eligible for return" }, { status: 400 });
        }

        order.orderStatus = RETURN_INICIATED

        await order.save();

        return NextResponse.json({ success: true, message: "Return request submitted successfully" });

    } catch (error) {
        console.error("Error processing return order:", error);
        return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
    }
}