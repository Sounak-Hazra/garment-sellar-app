// app/api/(auth)/verify/route.js

import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import jwt from 'jsonwebtoken';


export async function POST(req) {
    const { phone, otp } = await req.json();


    if (!phone || !otp) {
        return NextResponse.json(
            { success: false, error: "Phone and OTP required" },
            { status: 400 }
        );
    }

    const numOtp = parseInt(otp)

    await connectDb();

    try {
        const user = await userModels.findOne({ phone });

        if (!user) {
            return NextResponse.json(
                { success: false, error: "User not found" },
                { status: 404 }
            );
        }

        if (!user.currentOtp || !user.otpExpiry) {
            return NextResponse.json(
                { success: false, error: "OTP not found. Please request again." },
                { status: 400 }
            );
        }

        if (Date.now() > new Date(user.otpExpiry).getTime()) {
            return NextResponse.json(
                { success: false, error: "OTP expired" },
                { status: 400 }
            );
        }

        if (user.currentOtp !== numOtp) {
            return NextResponse.json(
                { success: false, error: "Invalid OTP" },
                { status: 400 }
            );
        }

        user.isverified = true;
        user.currentOtp = undefined;
        user.otpExpiry = undefined;
        await user.save();

        const payload = {
            id: user._id,
            number: user.phone,
            address: user.address,
        };

        const response = NextResponse.json({
            success: true,
            message: "OTP verified successfully",
            user,
        });

        if (user.isadmin) {
            const adminPayload = {
                id: user._id,
                number: user.phone,
                address: user.address,
                admin: user.isadmin,
            };

            const adminToken = jwt.sign(adminPayload, process.env.JWT_SECRET, { expiresIn: '10d' });
            response.cookies.set('isadmin', adminToken, {
                httpOnly: true,
                path: '/',
                maxAge: 60 * 60 * 24,
                secure: process.env.NODE_ENV === 'production',
            });
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });



        response.cookies.set('session', token, {
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60 * 24,
            secure: process.env.NODE_ENV === 'production',
        });


        return response;

    } catch (error) {
        console.error("Error verifying OTP:", error);
        return NextResponse.json(
            { success: false, error: "Server error", details: error.message },
            { status: 500 }
        );
    }
}
