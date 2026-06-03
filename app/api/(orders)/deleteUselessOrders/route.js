import orderModels from "@/models/order.models";
import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import { cookies } from "next/headers";
import { MongooseError } from "mongoose";
import jwt from "jsonwebtoken"
import { JsonWebTokenError } from "jsonwebtoken";



export async function DELETE() {

    try {

        await connectDb();

        const cookieStore = await cookies()

        const token = cookieStore.get('isadmin')?.value;

        if (!token) {
            return NextResponse.json({ success: false, message: "You are unauthorized. Plese Login" }, { status: 401 });
        }

        const decode = await jwt.verify(token, process.env.JWT_SECRET)

        if (!decode?.admin) {
            return NextResponse.json({ success: false, message: "You are not a admin." }, { status: 401 });
        }

        // Step 1: Get the documents to delete using aggregation
        const oldOrders = await orderModels.aggregate([
            {
                $match: {
                    $expr: {
                        $and: [
                            {
                                $lt: [
                                    '$createdAt',
                                    {
                                        $dateSubtract: {
                                            startDate: '$$NOW',
                                            unit: 'hour',
                                            amount: 3
                                        }
                                    }
                                ]
                            },
                            { $eq: ['$confimedByUser', false] },
                            { $eq: ['$paymentStatus', 'not paid'] }
                        ]
                    }
                }
            }
        ]);

        // Step 2: Extract IDs
        const idsToDelete = oldOrders.map(order => order._id);

        // Step 3: Delete those orders
        await orderModels.deleteMany({ _id: { $in: idsToDelete } });


        return NextResponse.json({ message: "Useless orders deleted successfuly.", success: true }, { status: 200 })


    } catch (error) {
        console.log(error)
        if (error instanceof JsonWebTokenError) {
            return NextResponse.json({ message: "Invalid token please relogin.", success: false }, { status: 401 })
        }

        if (error instanceof MongooseError) {
            return NextResponse.json({ message: "Data base error", success: false }, { status: 500 })
        }

        return NextResponse.json({ message: "Something went wrong.", success: false }, { status: 500 })
    }

}