import { NextResponse } from "next/server";
import orderModels from "@/models/order.models";
import userModels from "@/models/user.models";
import shirtsModels from "@/models/product.models";
import connectDb from "@/dbConnect/connect";
import { orderSchema } from "@/schemas/orderSchema";
import mongoose from "mongoose";


export async function POST(req) { 
    try {
        await connectDb();

        
        const { phone, userId, orderId, shippingAddress, paymentMethod } = await req.json();

        const user = await userModels.findOne({ $or: [{ _id: new mongoose.Types.ObjectId(userId) }, { phone }] });

         if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        if (user.isverified === false) {
            return NextResponse.json({ message: "User not verified" }, { status: 403 });
        }

        const order = await orderModels.findById(new mongoose.Types.ObjectId(orderId));

        if (!order) {
            return NextResponse.json({ message: "Order not found" }, { status: 404 });
        }

        order.shippingAddress = shippingAddress;
        order.paymentMethod = paymentMethod;




        if (!orderValidation.success) {
            const error = orderValidation.error.format();
            return NextResponse.json({ message: error ||  "Validation failed", error }, { status: 400 });
        }

        const orderValidation = orderSchema.safeParse(order);

       
        if (!orderValidation.success) {
            const error = orderValidation.error.format();
            return NextResponse.json({ message: "Validation failed", error }, { status: 400 });
        }
        


        const newOrder = await orderModels.findById(order._id)
        
        user.currentOrders.push(newOrder._id);
        user.orderHistory.push(newOrder._id);
        await user.save();

        const shirtPromises = products.map(async (item) => {
            const shirt = await shirtsModels.findById(item.productId);
            if (shirt) {
                shirt.stock -= item.quantity;
                await shirt.save();
            }
        });
        
        await Promise.all(shirtPromises);

        return NextResponse.json({ message: "Order generated successfully", newOrder }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}