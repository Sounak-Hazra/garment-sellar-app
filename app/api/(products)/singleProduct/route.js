// app/api/product/details/route.js

import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import shirtsModels from "@/models/product.models";
import mongoose from "mongoose";

export async function POST(req) {
    await connectDb();

    try {
        const { id } = await req.json();


        if (!id) {
            return NextResponse.json(
                { success: false, error: "Product ID is required" },
                { status: 400 }
            );
        }

        const product = await shirtsModels.findById(new mongoose.Types.ObjectId(id));

        if (!product) {
            return NextResponse.json(
                { success: false, error: "Product not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            product,
        });

    } catch (error) {
        console.error("Error fetching product:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Something went wrong",
                details: error.message,
            },
            { status: 500 }
        );
    }
}
