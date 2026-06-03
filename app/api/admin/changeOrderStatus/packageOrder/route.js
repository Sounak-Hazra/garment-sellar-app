import orderModels from "@/models/order.models";
import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import { CANCELLED_ORDER, COD, DELIVERED_ORDER, PACKAGED_ORDER, PAID, PENDING_ORDER, SHIPPED_ORDER } from "@/constant";

export async function POST(request) {
    const { orderId, deliveryPartnerNumber } = await request.json();
    if (!orderId) {
        return NextResponse.json({ message: "Order ID is required", success: false }, { status: 400 });
    }
    await connectDb();
    try {
        const order = await orderModels.findById(orderId);
        if (!order) {
            return NextResponse.json({ message: "Order not found", success: false }, { status: 404 });
        }

        if (order.orderStatus !== PENDING_ORDER) {
            return NextResponse.json({ message: "Order is not pending", success: false }, { status: 400 });
        }
        if (order.orderStatus === PACKAGED_ORDER) {
            order.orderStatus = PACKAGED_ORDER;
            if (deliveryPartnerNumber) {
                order.deliveryPartner = deliveryPartnerNumber;
            }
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
            return NextResponse.json({ message: "Order is not cod but not paid cancle this order !", success: false }, { status: 400 });
        }

        order.orderStatus = PACKAGED_ORDER;
        if (deliveryPartnerNumber) {
            order.deliveryPartner = deliveryPartnerNumber;
        }
        await order.save();
        return NextResponse.json({ message: "Order packaged successfully", success: true }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
    }
}