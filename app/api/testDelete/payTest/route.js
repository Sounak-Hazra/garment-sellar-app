import { NextResponse } from "next/server";
import Razorpay from "razorpay"


export async function POST(request) {
    try {


        const id = process.env.RESOR_KEY_ID
        const secret = process.env.RESOR_SECRET
        var instance = new Razorpay({ key_id: id, key_secret: secret });

        const order = await instance.orders.create({
            amount: 1000,
            currency: "INR",
            receipt: "receipt#1",
        })


        return NextResponse.json({ order }, { status: 200 })
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Internal server error", error }, { status: 500 })

    }
}