import userModels from "@/models/user.models";
import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import { sendOtp } from "@/lib/otp/sendotp";


export async function POST(req) {
    const { phone } = await req.json();
    
    if (!phone) {
        return NextResponse.json({ success: false, error: "Phone number is required" }, { status: 400 });
    }
    
    try {
        await connectDb();
        const user = await userModels.findOne({ phone });
    
        if (!user) {
        return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
        }
    
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        const otpExpiry = Date.now() + 5 * 60 * 1000;

        const isSendOtp = await sendOtp(phone, otp);

        if (!isSendOtp) {
            return NextResponse.json({ success: false, error: "Failed to send OTP" }, { status: 500 });
        }

        user.currentOtp = otp;
        user.otpExpiry = otpExpiry;
        await user.save();
    
        return NextResponse.json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
        console.error("Error sending OTP:", error);
        return NextResponse.json({ success: false, error: error.message || "Internal server error" }, { status: 500 });
    }
}
    