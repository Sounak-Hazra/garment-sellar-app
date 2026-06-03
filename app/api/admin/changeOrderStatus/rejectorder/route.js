import { CANCELLED_ORDER, COD, FAILED, PAID, REFUNDED } from "@/constant";
import connectDb from "@/dbConnect/connect";
import orderModels from "@/models/order.models";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";



export async function POST(req) {

    const cookieStore = await cookies();
    const token = cookieStore.get("isadmin")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded || !decoded.admin) {
        return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }
    const { orderId } = await req.json();

    if (!orderId) {
        return NextResponse.json({ error: "Order ID is required" }, { status: 400 });
    }

    await connectDb();

    try {
        const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId));

        if (!order) {
            return NextResponse.json({ error: "Order not found" }, { status: 404 });
        }

        if (order.orderStatus === CANCELLED_ORDER) {
            return NextResponse.json({ error: "Order already rejected" }, { status: 400 });
        }

        if (order.paymentMethod !== COD && order.paymentStatus === PAID) {
            const now = new Date()

            const isRefundable = (now - new Date(order.createdAt)) / (1000 * 60 * 60) <= 24;

            if (!isRefundable) {
                order.isRefundable = false;
                return NextResponse.json({ message: "Order is not refundable", success: false }, { status: 400 });
            }

            if (!process.env.RESOR_KEY_ID || !process.env.RESOR_SECRET) {
                return NextResponse.json({ error: "Payment configuration missing" }, { status: 500 });
            }
            const razorpay = new Razorpay({
                key_id: process.env.RESOR_KEY_ID,
                key_secret: process.env.RESOR_SECRET,
            });

            const refund = await razorpay.payments.refund(order.onlinePaymentId, {
                amount: Math.round(order.totalAmount * 100),
            });

            if (!refund) {
                return NextResponse.json({ message: "Refund failed", success: false }, { status: 400 });
            }
            order.isRefunded = true;
            order.refundId = refund.id; // Store the refund ID
            order.cancledByUser = false; // Mark as cancelled by user
            order.canclable = false; // Mark as not cancellable anymore
            order.paymentStatus = REFUNDED;
            order.orderStatus = CANCELLED_ORDER;
            await order.save()
            return NextResponse.json({ message: "Payment refunded please recheck rezorpay dashboard.",success:true }, { status: 200 });
        }

        if (order.paymentMethod === COD && order.paymentStatus !== PAID) {
            order.paymentStatus = FAILED;
            order.orderStatus = CANCELLED_ORDER;
            order.cancledByUser = false; // Mark as cancelled by user
            order.canclable = false; // Mark as not cancellable anymore
            await order.save();
            return NextResponse.json({ message: "Order rejected successfully", success: true }, { status: 200 });
        }

        order.orderStatus = CANCELLED_ORDER;

        await order.save();

        return NextResponse.json({ message: "Order rejected successfully", success: true }, { status: 200 });

    } catch (error) {
        console.error("Error rejecting order:", error);
        return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
    }
}