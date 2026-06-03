import connectDb from "@/dbConnect/connect";
import orderModels from "@/models/order.models";
import { NextResponse } from "next/server";
import { ORDER_STATUSES, PENDING_ORDER } from "@/constant";
import shirtsModels from "@/models/product.models";


export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = searchParams.get("page") || 1;
        const limit = searchParams.get("limit") || 500;
        const orderStatus = searchParams.get("orderStatus") || PENDING_ORDER;

        if (!ORDER_STATUSES.includes(orderStatus)) {
            return NextResponse.json({ message: "Invalid order status",success:false }, { status: 400 });
        }

        await connectDb();

        const orders = await orderModels.find({ orderStatus: orderStatus,confimedByUser: true })
            .populate("products._id")
            .limit(limit)
            .skip((page - 1) * limit);
        
        if (!orders.length) {
            return NextResponse.json({ message: "No orders found",orders:[],success:true }, { status: 404 });
        }
        return NextResponse.json({ orders, total: orders.length,success:true }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}