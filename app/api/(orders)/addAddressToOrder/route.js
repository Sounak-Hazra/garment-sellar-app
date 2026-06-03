import orderModels from "@/models/order.models";
import connectDb from "@/dbConnect/connect";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { addressSchema } from "@/schemas/address.schema.js";

export async function POST(req) {
    try {
        await connectDb();

        const { orderId, address } = await req.json();

        const isAddressValid = addressSchema.safeParse(address);

        if (!isAddressValid.success) {
            return NextResponse.json({ message: "Invalid address data", errors: isAddressValid.format(),success:false }, { status: 400 });
        }
        if (!orderId) {
            return NextResponse.json({ message: "Link broken try to reorder !",success:false }, { status: 400 });
        }

        const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId));

        if (!order) {
            return NextResponse.json({ message: "Order not found",success:false }, { status: 404 });
        }

        if (order.confimedByUser) {
            return NextResponse.json({ message: "Order already confirmed can't able to modify address.",success:false }, { status: 400 });
        }

        order.shippingAddress = address;

        await order.save();

        return NextResponse.json({ message: "Address added to order successfully", id: order._id,success:true }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal Server Error",success:false }, { status: 500 });
    }
}