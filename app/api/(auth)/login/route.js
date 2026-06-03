import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import { sendOtp } from "@/lib/otp/sendotp.js";
import { NextResponse } from "next/server";
import { userLoginSchema } from "@/schemas/login.schema";
import { userSignupSchema } from "@/schemas/singup.schema";

export async function POST(req) {
    const { phone, name, address } = await req.json();

    if (!phone) {
        return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    await connectDb();

    try {
        const user = await userModels.findOne({ phone });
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
            return NextResponse.json({ message: "OTP sent to existing user", success: true }, { status: 200 });
        }


        if (!user && !name && !address) {
            return NextResponse.json({ message: "No account found with this user name please singup first !" }, { status: 404 });
        }

        const isOk = userSignupSchema.safeParse({ phone, name, address });
        
        if (!isOk.success) {
            return NextResponse.json({
                success: false,
                error: isOk.error.errors[0].message,
            }, { status: 400 });
        }

        //adding name and phone maunally because it is in model but not in schema
        address.name = name;
        address.phone = phone;

        const newUser = await userModels.create({
            phone,
            name,
            address: [address],
            currentOtp: otp,
            otpExpiry: otpExpiry
        });

        if (!newUser) {
            return NextResponse.json({ message: "Failed to create user", success: false }, { status: 500 });
        }

        const otpSentToNewUser = await sendOtp(phone, otp);
        if (!otpSentToNewUser) {

            await userModels.deleteOne({ phone})
            throw new Error("Failed to send OTP to new user Please Check your phone number.");
            // return NextResponse.json({ error: "Failed to send OTP", success: false }, { status: 500 });
        }

        return NextResponse.json({ message: "OTP sent to new user", success: true }, { status: 200 });

    } catch (error) {
        console.error("Error in login route:", error);
        return NextResponse.json({ error: "Server error", message: error.message || "Failed to send OTP to your phone." }, { status: 500 });
    }
}
