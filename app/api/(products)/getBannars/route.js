import bannarsModels from "@/models/bannars.models";
import connectDb from "@/dbConnect/connect";
import { NextResponse } from "next/server";


export async function GET() {
    await connectDb();

    try {
        const bannars = await bannarsModels.find({ isActive: true }).sort({ createdAt: -1 });


        if (!bannars || bannars.length === 0) {
            return NextResponse.json({ message: "No active banners found",bannars: [] }, { status: 404 });
        }

        return NextResponse.json({bannars,success:true}, { status: 200 });
    } catch (error) {
        console.error("Error fetching banners:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}