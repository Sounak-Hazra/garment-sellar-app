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

        const { phone, userId, products, totalAmount, } = await req.json();


        const user = await userModels.findOne({ $or: [{ _id: new mongoose.Types.ObjectId(userId) }, { phone }] });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        if (user.isverified === false) {
            return NextResponse.json({ message: "User not verified" }, { status: 403 });
        }

        products.forEach((item) => {
            item.quantity = Number(item.quantity);
        });

        let checkTotalAmount = 0;

        await Promise.all(products.map(async (item) => {
            const shirt = await shirtsModels.findById(new mongoose.Types.ObjectId(item._id));
            if (shirt) {
                checkTotalAmount += shirt.price * item.quantity;
            }
        }));

        const finalProducts = products.map((item) => {
            return {
                _id: new mongoose.Types.ObjectId(item._id),
                quantity: item.quantity,
                size: item.isSizeRequired ? item.size : undefined,
                color: item.isColorRequired ? item.color : undefined,
            };
        });

        const order = {
            userId: new mongoose.Types.ObjectId(user._id),
            products: finalProducts,
            totalAmount : checkTotalAmount,
        };


        const newOrder = await orderModels.create(order);

        if (!newOrder) {
            return NextResponse.json({ message: "Failed to create order" }, { status: 500 });
        }
        
        return NextResponse.json({ message: "Order generated successfully", id: newOrder._id }, { status: 201 });
    } catch (error) {
        console.error("Error creating order:", error);  
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}