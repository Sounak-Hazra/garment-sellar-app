import orderModels from "@/models/order.models";
import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import { CANCELLED_ORDER, COD, DELIVERED_ORDER, DISPATCHED_ORDER, PAID, SHIPPED_ORDER } from "@/constant";
import mongoose from "mongoose";


export async function POST(request) {
    const { orderId } = await request.json();
    if (!orderId) {
        return NextResponse.json({ message: "Order ID is required", success: false }, { status: 400 });
    }

    await connectDb();
    try {
        const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId));
        if (!order) {
            return NextResponse.json({ message: "Order not found", success: false }, { status: 404 });
        }

        if (order.orderStatus !== SHIPPED_ORDER) {
            return NextResponse.json({ message: "Order is not shipped", success: false }, { status: 400 });
        }
        if (order.orderStatus === DELIVERED_ORDER) {
            return NextResponse.json({ message: "Order already delivered", success: false }, { status: 400 });
        }

        if (order.orderStatus === CANCELLED_ORDER) {
            return NextResponse.json({ message: "Order already cancelled", success: false }, { status: 400 });
        }

        if (order.paymentMethod !== COD && order.paymentStatus !== PAID) {
            return NextResponse.json({ message: "Order is not paid cancle this order !", success: false }, { status: 400 });
        }

        order.orderStatus = DISPATCHED_ORDER;
        await order.save()

        return NextResponse.json({ message: "Order dispatched successfully", success: true }, { status: 200 });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
    }
}