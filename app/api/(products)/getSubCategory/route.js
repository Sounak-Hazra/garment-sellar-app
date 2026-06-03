import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import SubCategory from "@/models/subcategory.models";



export async function GET(req) {
    try {
        await connectDb();
        const { searchParams } = new URL(req.url);

        const category = searchParams.get("category");

        const subcategories = await SubCategory.find({ category });

        return NextResponse.json({ subcategories, success: true }, { status: 200 });
    } catch (err) {
        console.error('Error fetching subcategories:', err);
        return NextResponse.json({ message: 'Failed to fetch subcategories', error: err }, { status: 500 });
    }
}
