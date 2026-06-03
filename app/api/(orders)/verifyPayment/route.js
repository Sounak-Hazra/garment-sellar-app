import { PAID } from "@/constant";
import orderModels from "@/models/order.models";
import crypto from "crypto";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId, orderId } = body;
    
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RESOR_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");
        
    
        if (expectedSignature === razorpay_signature) {
            const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId));

            if (!order) {
                return NextResponse.json({ message: "Order not found", success: false }, { status: 404 });
            }

            console.log("here")

            order.isRefundable = true; 
            order.paymentStatus = PAID;
            order.confimedByUser = true; 
            order.onlinePaymentId = razorpay_payment_id; // Store the payment ID
            await order.save();
            return NextResponse.json({ success: true }, { status: 200 });
        } else {
            return NextResponse.json({ success: false }, { status: 400 });
        }
    } catch (error) {
        console.error("Error verifying payment:", error);
        return NextResponse.json({ message: "Internal server error", error }, { status: 500 });
        
    }
}
