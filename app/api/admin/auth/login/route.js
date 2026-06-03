import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import { sendOtp } from "@/lib/otp/sendotp.js";
import { NextResponse } from "next/server";
import { userLoginSchema } from "@/schemas/login.schema";

export async function POST(req) {
    const { phone, } = await req.json();

    if (!phone) {
        return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    await connectDb();


    try {
        const user = await userModels.findOne({ phone });

        if (!user || !user.isverified) {
            return NextResponse.json({ error: "User not found or not verified" }, { status: 404 });
        }

        if (!user.isadmin) {
            return NextResponse.json({ error: "You are not authorized to login" }, { status: 403 });
        }
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes

        if (user) {
            user.currentOtp = otp;
            user.otpExpiry = otpExpiry;
            await user.save();

            const otpSent = await sendOtp(phone, otp);
            if (!otpSent) {
                return NextResponse.json({ error: "Failed to send OTP", success: false }, { status: 500 });
            }
            return NextResponse.json({ message: "OTP sent to admin's number.", success: true }, { status: 200 });
        }

        return NextResponse.json({ error: "User not found" }, { status: 404 });

    } catch (error) {
        return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
    }
}
