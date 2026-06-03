import { NextResponse } from "next/server";


export async function GET(req) {
    const response = NextResponse.json(
        { success: true, message: "Logout successful" },
        { status: 200 }
    );

    response.cookies.delete("session");
    response.cookies.delete("isadmin");

    return response;
}