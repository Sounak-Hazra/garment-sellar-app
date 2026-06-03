import { NextResponse } from "next/server";
import orderModels from "@/models/order.models";
import connectDb from "@/dbConnect/connect";
import mongoose from "mongoose";



export async function GET(request) {

    try {

        const { searchParams } = new URL(request.url);
        const orderId = searchParams.get("orderId");
        await connectDb();

        if (!orderId) {
            return NextResponse.json({ message: "Order ID is required" }, { status: 400 });
        }

        const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId)).populate("products._id");

        console.log(order);
        if (!order) {
            return NextResponse.json({ message: "Order not found" }, { status: 404 });
        }

        return NextResponse.json({ order }, { status: 200 });
    } catch (error) {
        console.error("Error fetching order details:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
