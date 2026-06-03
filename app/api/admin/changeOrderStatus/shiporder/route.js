import { CANCELLED_ORDER, COD, DELIVERED_ORDER, PACKAGED_ORDER, PAID, SHIPPED_ORDER } from "@/constant";
import connectDb from "@/dbConnect/connect";
import orderModels from "@/models/order.models";
import { NextResponse } from "next/server";




export async function POST(request) {
    const { orderId } = await request.json();
    
    if (!orderId) {
        return NextResponse.json({ message: "Order ID is required",success:false }, { status: 400 });
    }
    
    await connectDb();
    
    try {
        const order = await orderModels.findById(orderId);
    
        if (!order) {
        return NextResponse.json({ message: "Order not found",success:false }, { status: 404 });
        }

        if (order.orderStatus !== PACKAGED_ORDER) {
            return NextResponse.json({ message: "Order is not packaged", success: false }, { status: 400 });
        }

        if (order.orderStatus === SHIPPED_ORDER) {
            order.orderStatus = SHIPPED_ORDER;
            await order.save();
            return NextResponse.json({ message: "Order already packaged", success: false }, { status: 400 });
        }

        if (order.orderStatus === DELIVERED_ORDER) {
            return NextResponse.json({ message: "Order already delivered", success: false }, { status: 400 });
        }

        if (order.orderStatus === CANCELLED_ORDER) {
            return NextResponse.json({ message: "Order already cancelled", success: false }, { status: 400 });
        }

        if (order.paymentMethod !== COD && order.paymentStatus !== PAID) {
            return NextResponse.json({ message: "Order is Online payment buy not paid cancle this order !", success: false }, { status: 400 });
        }

    
        // Update the order status to shipped
        order.orderStatus = SHIPPED_ORDER;
        await order.save();
    
        return NextResponse.json({ message: "Order shipped successfully", success: true }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal server error",success:false }, { status: 500 });
    }
}