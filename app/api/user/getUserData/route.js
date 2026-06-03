import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import mongoose from "mongoose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import orderModels from "@/models/order.models";
import shirtsModels from "@/models/product.models";


export async function GET(request) {

  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;

  if (!token) {
    return NextResponse.json({ success: false, user: null });
  }

  const user = jwt.verify(token, process.env.JWT_SECRET);


  if (!user.id && !user.number) {
    return NextResponse.json({ message: "User ID is required", success: false }, { status: 400 });
  }

  await connectDb();

  try {
    const details = await userModels.findOne({ $or: [{ _id: new mongoose.Types.ObjectId(user.id) }, { phone: user.number }] }).select("-currentOtp -otpExpiry -isverified -isadmin" - "orderHistory" - "currentOrder")

    const orders = await orderModels.aggregate(
      [
        {
          $match: {
            userId: new mongoose.Types.ObjectId(user.id),
            confimedByUser: true
          }
        },
        {
          $unwind: {
            path: "$products",
          }
        },
        {
          $lookup: {
            from: "tshirts",
            localField: "products._id",
            foreignField: "_id",
            as: "products.product"
          }
        },
        {
          $unwind: {
            path: "$products.product",
            preserveNullAndEmptyArrays: true
          }
        },
        {
          $group: {
            _id: "$_id",
            products: {
              $push: "$products"
            },
            date: {
              $first: "$createdAt"
            },
            totalAmount: {
              $first: "$totalAmount"
            },
            orderStatus: {
              $first: "$orderStatus"
            },
            userId: {
              $first: "$userId"
            },
            paymentStatus: {
              $first: "$paymentStatus"
            },
            paymentMethod: {
              $first: "$paymentMethod"
            }
          }
        },
        {
          $sort: {
            date: -1
          }
        }
      ]
    )


    if (!details) {
      return NextResponse.json({ message: "User not found", success: false }, { status: 404 });
    }


    return NextResponse.json({ message: "User data fetched successfully", success: true, user: details, orders: orders }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
  }
}