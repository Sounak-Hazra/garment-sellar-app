import orderModels from "@/models/order.models";
import connectDb from "@/dbConnect/connect";
import { NextResponse } from "next/server";
import { COD, PENDING, PENDING_ORDER, RAZORPAY } from "@/constant";
import mongoose from "mongoose";
import { orderSchema } from "@/schemas/orderSchema";
import userModels from "@/models/user.models";
import Razorpay from "razorpay";
import { v4 as uuidv4 } from "uuid";



export async function POST(request) {
    const { orderId, paymentMethod, phone, userId } = await request.json();
    await connectDb();

    try {
        const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId));

        if (!order) {
            return NextResponse.json({ message: "Order not found", success: false }, { status: 404 });
        }

        if (order.confimedByUser) {
            return NextResponse.json({ message: "Order already confirmed by user", success: false }, { status: 400 });
        }

        if (order.paymentStatus === "paid") {
            return NextResponse.json({ message: "Order already paid", success: false }, { status: 400 });
        }


        if (order.userId.toString() !== userId) {
            return NextResponse.json({ message: "You are not authorized to confirm this order", success: false }, { status: 403 });
        }

        const user = await userModels.findOne({ $or: [{ _id: new mongoose.Types.ObjectId(userId) }, { phone }] });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        if (user.isverified === false) {
            return NextResponse.json({ message: "User not verified" }, { status: 403 });
        }

        if (paymentMethod === "cod") {
            order.paymentMethod = COD;
            order.paymentStatus = PENDING;
            order.orderStatus = PENDING_ORDER;
            order.confimedByUser = true; // Set confirmed by user to true

            const verifyOrder = orderSchema.safeParse(order);

            if (!verifyOrder.success) {
                return NextResponse.json({ message: "Order validation failed", errors: verifyOrder.error.format(), success: false }, { status: 400 });
            }

            user.currentOrders.push(order._id);
            user.orderHistory.push(order._id);
            await user.save();
            await order.save();

            return NextResponse.json({ message: "Order placed successfully", order, success: true }, { status: 200 });

        }

        if (paymentMethod === RAZORPAY) {

            try {
                const instance = new Razorpay({ key_id: process.env.RESOR_KEY_ID, key_secret: process.env.RESOR_SECRET });

                const recipt = uuidv4();

                const resorPayorder = await instance.orders.create({
                    amount: parseInt(order.totalAmount) * 100,
                    currency: "INR",
                    receipt: recipt,
                    notes: {
                        orderId: orderId,
                        userId: userId,
                        phone: phone
                    }
                })


                if (!resorPayorder) {
                    return NextResponse.json({ message: "Failed to create Razorpay order", success: false }, { status: 500 });
                }

                order.paymentMethod = RAZORPAY;
                order.paymentStatus = PENDING;
                order.orderStatus = PENDING_ORDER;
                await order.save();

                return NextResponse.json({ message: "Order placed successfully", order: resorPayorder, success: true }, { status: 200 });
            } catch (error) {
                console.error("Error creating Razorpay instance:", error);
                return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });

            }

        }
        return NextResponse.json({ message: "This payment method is not working yeat use COD , Thankyou." }, { status: 400 });

    } catch (error) {
        console.error("Error placing order:", error);
        return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
    }
}