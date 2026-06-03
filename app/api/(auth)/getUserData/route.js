import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import userModels from "@/models/user.models";
import mongoose from "mongoose";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;

  console.log("Token from cookies:", token);

  if (!token) {
    return NextResponse.json({ success: false, user: null });
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);


    if (!user) {
      return NextResponse.json({ success: false, user: null });
    }

    const dbUser = await userModels.findById( new mongoose.Types.ObjectId(user.id));
    if (!dbUser) {
      return NextResponse.json({ success: false, user: null });
    }

    return NextResponse.json({ success: true, user,address: dbUser.address });
  } catch (error) {
    console.error("Error verifying token:", error);
    return NextResponse.json({ success: false, user: null });
  }
}
