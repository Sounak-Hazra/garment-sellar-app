import { CANCELLED_ORDER, COD, DELIVERED_ORDER, DISPATCHED_ORDER, PAID, SHIPPED_ORDER } from "@/constant";
import connectDb from "@/dbConnect/connect";
import orderModels from "@/models/order.models";
import { NextResponse } from "next/server";




export async function POST(request) {
    const { orderId } = await request.json();

    if (!orderId) {
        return NextResponse.json({ message: "Order ID is required", success: false }, { status: 400 });
    }

    await connectDb();

    try {
        const order = await orderModels.findById(orderId);

        if (!order) {
            return NextResponse.json({ message: "Order not found", success: false }, { status: 404 });
        }

        if (order.orderStatus !== DISPATCHED_ORDER) {
            return NextResponse.json({ message: "Order is not dispatched", success: false }, { status: 400 });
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

        order.isRefunded = false;
        order.cancledByUser = false; 
        order.canclable = false; 
        order.isRefundable = false;
        order.orderStatus = DELIVERED_ORDER
        order.paymentStatus = PAID
        await order.save();

        return NextResponse.json({ message: "Order delivered successfully", success: true }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
    }
}