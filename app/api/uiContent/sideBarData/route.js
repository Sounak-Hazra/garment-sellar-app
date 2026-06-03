import SubCategory from "@/models/subcategory.models";
import connectDb from "@/dbConnect/connect";
import { NextResponse } from "next/server";
import { CATEGORYS } from "@/constant";

export async function GET() {
  await connectDb();

  try {
    const data = [];

    await Promise.all(
      CATEGORYS.map(async (category) => {
        const subcategories = await SubCategory.find({ category });
        const grouped = {};

        subcategories.forEach((sub) => {
          const aliasParts = sub.alias.split("-");
          const mainGroup = aliasParts[0].toLowerCase();

          if (!grouped[mainGroup]) grouped[mainGroup] = [];
          grouped[mainGroup].push(sub);
        });

        const groupedArray = Object.keys(grouped).map((key) => ({
          group: key,
          items: grouped[key],
        }));

        data.push({ category, groups: groupedArray });
      })
    );


    return NextResponse.json({
      message: "Subcategories fetched and grouped successfully",
      data,
      success: true,
    }, { status: 200 });
  } catch (error) {
    console.error("Error fetching subcategories:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
