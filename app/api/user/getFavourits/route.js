import Favourite from "@/models/fovourits.models";
import connectDb from "@/dbConnect/connect";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";


export async function GET(request) {
    try {

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        if (!userId) {
            return NextResponse.json({ success: false, message: "User ID is required" }, { status: 400 });
        }

        await connectDb();

        const favourites = await Favourite.aggregate([
            {
                '$match': {
                    'userId': new ObjectId('68248592b8149b1c394c9082')
                }
            }, {
                '$group': {
                    '_id': 'null',
                    'products': {
                        '$push': '$productId'
                    }
                }
            }, {
                '$unwind': {
                    'path': '$products'
                }
            }, {
                '$lookup': {
                    'from': 'tshirts',
                    'localField': 'products',
                    'foreignField': '_id',
                    'as': 'product'
                }
            }, {
                '$unwind': {
                    'path': '$product'
                }
            }, {
                '$group': {
                    '_id': 'null',
                    'products': {
                        '$push': '$product'
                    }
                }
            }
        ]);

        if (!favourites) {
            return NextResponse.json({ success: false, message: "No favourites found for this user" }, { status: 404 });
        }

        return NextResponse.json({ success: true, favourites : favourites[0].products  }, { status: 200 });
    } catch (error) {
        console.error("Error fetching favourites:", error);
        return NextResponse.json({ success: false, message: error.message || "Internal Server Error" }, { status: 500 });
    }
}
