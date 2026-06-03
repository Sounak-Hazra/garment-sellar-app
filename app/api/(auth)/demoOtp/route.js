import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import { NextResponse } from "next/server";

const isDemoMode = () =>
  process.env.APP_ENV === "demo" ||
  process.env.DEMO_MODE === "true" ||
  process.env.NEXT_PUBLIC_APP_ENV === "demo" ||
  process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export async function POST(req) {
  const { phone } = await req.json();

  if (!isDemoMode()) {
    return NextResponse.json(
      { success: false, message: "Demo OTP preview is disabled." },
      { status: 403 }
    );
  }

  if (!phone) {
    return NextResponse.json(
      { success: false, message: "Phone number is required." },
      { status: 400 }
    );
  }

  await connectDb();

  try {
    const user = await userModels.findOne({ phone }).select("phone currentOtp");

    if (!user || !user.currentOtp) {
      return NextResponse.json(
        { success: false, message: "OTP not found for this phone number." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        otp: String(user.currentOtp),
        message:
          "Showcase mode is enabled, so we are displaying the OTP here for demo purposes.",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch OTP." },
      { status: 500 }
    );
  }
}
