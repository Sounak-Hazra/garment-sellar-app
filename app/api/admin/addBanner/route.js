import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import bannarsModels from "@/models/bannars.models";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { cloudinaryUploadBuffer } from "@/lib/uploadInCloud/cloudinary";
import { CATEGORYS } from "@/constant";

const FILE_NAMES = "image";

async function upload(formData) {
    const file = formData.get(FILE_NAMES);


    if (!file) {
        throw { status: 400, message: 'No files uploaded' };
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadResult = await cloudinaryUploadBuffer(buffer, "NA");

    return uploadResult

}



export async function POST(req) {
    await connectDb();

    try {

        const cookieStore = await cookies();
        const token =  cookieStore.get("isadmin")?.value;

        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded || !decoded.admin) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const formData = await req.formData()



        const title = formData.get("title");
        const category = formData.get("category") || "";
        const subcategory = formData.get("subcategory") || "";
        const startDateRaw = formData.get("startDate");
        const endDateRaw = formData.get("endDate");
        const filters = formData.get("filters") || {};

        // Format to YYYY-MM-DD
        const formatDate = (dateStr) => {
            const date = new Date(dateStr);
            return date.toISOString().split("T")[0];
        };

        // Generate today's date and 30 days later
        const today = new Date();
        const thirtyDaysLater = new Date(today);
        thirtyDaysLater.setDate(today.getDate() + 30);

        // Apply default if not provided
        const startDate = startDateRaw ? formatDate(startDateRaw) : formatDate(today);
        const endDate = endDateRaw ? formatDate(endDateRaw) : formatDate(thirtyDaysLater);

        // Build query params
        const queryParams = new URLSearchParams();

        if (startDate) queryParams.set("startDate", startDate);
        if (endDate) queryParams.set("endDate", endDate);

        const link = `/buy${category ? `/${category}` : ""}${subcategory ? `/${subcategory}` : ""}${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;


        const image = await upload(formData);

        const newBanner = await bannarsModels.create({
            title,
            image: image.secure_url, 
            category,
            subcategory,
            startDate: startDate,
            endDate: endDate,
            filters: {}, 
            isActive: true, 
            link: link 
        });

        if (!newBanner) {
            return NextResponse.json({ error: "Failed to create banner" }, { status: 500 });
        }

        return NextResponse.json({ message: "Banner added successfully", banner: newBanner,success:true }, { status: 201 });
    } catch (error) {
        console.error("Error adding banner:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}