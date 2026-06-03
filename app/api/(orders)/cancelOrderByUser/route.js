import { NextResponse } from "next/server";
import orderModels from "@/models/order.models";
import connectDb from "@/dbConnect/connect";
import { CANCELLED_ORDER, COD, FAILED, PAID, REFUNDED } from "@/constant";
import Razorpay from "razorpay";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";




export async function POST(request) {
    try {

        const cookieStore = await cookies();
        const token = cookieStore.get("session")?.value;

        if (!token) {
            return NextResponse.json({ message: "Unauthorized", success: false }, { status: 401 });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            return NextResponse.json({ message: "Forbidden", success: false }, { status: 403 });
        }
        await connectDb();
        const { orderId } = await request.json();

        const order = await orderModels.findById(orderId);
        if (!order) {
            return NextResponse.json({ message: "Order not found", success: false }, { status: 404 });
        }
        if (order.orderStatus === CANCELLED_ORDER) {
            return NextResponse.json({ message: "Order is already cancelled", success: false }, { status: 400 });
        }

        if (!order.canclable) {
            return NextResponse.json({ message: "Order is not cancellable for more details contact support.", success: false }, { status: 400 });
        }

        if (order.paymentMethod === COD ) {
            order.orderStatus = CANCELLED_ORDER;
            order.paymentStatus = FAILED; // Update payment status to FAILED for COD orders
            order.isRefunded = false; // No refund for COD orders
            order.cancledByUser = true; // Mark as cancelled by user
            await order.save();
            return NextResponse.json({ message: "Order cancelled successfully", success: true }, { status: 200 });
        }

        if (order.paymentStatus !== PAID) {
            return NextResponse.json({ message: "Order is Not Paid Yeat.", success: false }, { status: 400 });
        }

        if (order.isRefunded) {
            return NextResponse.json({ message: "Order is already refunded", success: false }, { status: 400 });
        }

        const now = new Date()

        const isRefundable = (now - new Date(order.createdAt)) / (1000 * 60 * 60) <= 24;

        if (!isRefundable) {
            order.isRefundable = false;
            return NextResponse.json({ message: "Order is not refundable", success: false }, { status: 400 });
        }

        const razorpay = new Razorpay({
            key_id: process.env.RESOR_KEY_ID,
            key_secret: process.env.RESOR_SECRET,
        });

        const refund = await razorpay.payments.refund(order.onlinePaymentId, {
            amount: parseInt(order.totalAmount * 100),
        });

        if (!refund) {
            return NextResponse.json({ message: "Refund failed", success: false }, { status: 400 });
        }



        order.orderStatus = CANCELLED_ORDER;
        order.paymentStatus = REFUNDED;
        order.isRefunded = true;
        order.refundId = refund.id; // Store the refund ID
        order.cancledByUser = true; // Mark as cancelled by user
        await order.save();

        return NextResponse.json({ message: "Order cancelled and refunded successfully", success: true }, { status: 200 });

    } catch (error) {
        console.error("Error cancelling order:", error);
        return NextResponse.json({ message: "Internal server error", error }, { status: 500 });
    }
}
