import shirtsModels from "@/models/product.models";
import connectDb from "@/dbConnect/connect";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        await connectDb()

        const skuIds = await shirtsModels.aggregate([
            {
                '$project': {
                    'skuId': 1
                }
            }
        ])

        if (skuIds.length < 1) {
            return NextResponse.json({ message: "No SKU IDs found" }, { status: 404 })
        }

        return NextResponse.json({ skuIds, success: true }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 })
    }
}
