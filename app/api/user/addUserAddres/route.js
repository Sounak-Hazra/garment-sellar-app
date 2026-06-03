import { NextResponse } from "next/server";
import userModels from "@/models/user.models";
import connectDb from "@/dbConnect/connect";
import { addressSchema } from "@/schemas/address.schema";


export async function POST(req) {
    const { id, address } = await req.json();

    if (!id) {
        return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    await connectDb();

    try {
        const user = await userModels.findById(id);

        if (!user) {
            return NextResponse.json({ error: "User not found", success: false }, { status: 404 });
        }

        const isOk = addressSchema.safeParse(address);

        if (!isOk.success) {
            return NextResponse.json({
                success: false,
                error: isOk.error.errors[0].message,
            }, { status: 400 });
        }

        //adding name and phone maunally because it is in model but not in schema

        user.address.push(address);
        await user.save();

        return NextResponse.json({ message: "Address added successfully", success: true }, { status: 200 });
    } catch (error) {
        console.error("Error adding address:", error);
        return NextResponse.json({ error: "Failed to add address", success: false }, { status: 500 });
    }
}