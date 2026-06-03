// import { NextResponse } from "next/server";
// import connectDb from "@/dbConnect/connect";
// import shirtsModels from "@/models/product.models";
// import { CATEGORY_MEN, CATEGORY_UNISEX, CATEGORY_WOMEN, MENS_SUBCATEGORIES_ARRAY, SUBCATEGORY_MEN, UNISEX_SUBCATEGORIES_ARRAY, WOMEN_SUBCATEGORIES_ARRAY } from "@/constant";
// import SubCategory from "@/models/subcategory.models";

// export async function GET(req) {
//     await connectDb();

//     try {
//         const { searchParams } = new URL(req.url);
//         const skip = parseInt(searchParams.get("skip") || "0");
//         const limit = parseInt(searchParams.get("limit") || "10");
//         const priceRangesParam = searchParams.get("priceRanges");
//         const sizesParam = searchParams.get("sizes");
//         const colorsParam = searchParams.get("colors");
//         const subcategory = searchParams.get("subcategory");
//         const category = searchParams.get("category");
//         const startDate = searchParams.get("startDate");
//         const endDate = searchParams.get("endDate");


//         const filter = {};


//         if (priceRangesParam) {
//             const priceRanges = priceRangesParam.split(",").map(range => {
//                 const [min, max] = range.split("-").map(Number);
//                 return { price: { $gte: min, $lte: max } };
//             });
//             filter.$or = priceRanges;
//         }

//         // Handle sizes filter
//         if (sizesParam) {
//             const sizes = sizesParam.split(",").map(s => s.trim());
//             filter.sizes = { $in: sizes };
//         }

//         // Handle colors filter
//         if (colorsParam) {
//             const colors = colorsParam.split(",").map(c => c.trim());
//             filter.colors = { $in: colors };
//         }

//         // Handle category filter
//         if (category) {
//             filter.$or = [
//                 { category: { $regex: category, $options: "i" } },
//                 { category: { $regex: CATEGORY_UNISEX, $options: "i" } }
//             ];
//         }

//         if (startDate || endDate) {
//             filter.createdAt = {};
//             if (startDate) filter.createdAt.$gte = new Date(startDate);
//             if (endDate) filter.createdAt.$lte = new Date(endDate);
//         }

//         if (subcategory) {
//             filter.subcategory = subcategory;
//         }

//         if (!subcategory) {
//             if (category) {
//                 const subCategories = await SubCategory.find({ category: category });
//                 const result = await Promise.all(subCategories.map((e) => {
//                     return shirtsModels.find({ ...filter, subcategory: e.alias }).limit(limit)
//                 }))
//                 const products = result.flat();

//                 return NextResponse.json({
//                     success: true,
//                     products,
//                 });

//             }
//         }

//         const products = await shirtsModels
//             .find(filter)
//             .sort({ createdAt: -1 })
//             .skip(skip * limit)
//             .limit(limit);



//         return NextResponse.json({
//             success: true,
//             products,
//         });
//     } catch (error) {
//         console.error("Error fetching products:", error);
//         return NextResponse.json(
//             {
//                 success: false,
//                 error: "Failed to fetch products",
//                 details: error.message,
//             },
//             { status: 500 }
//         );
//     }
// }
import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import shirtsModels from "@/models/product.models";
import SubCategory from "@/models/subcategory.models";
import {
    CATEGORY_UNISEX,
} from "@/constant";

export async function GET(req) {
    await connectDb();

    try {
        const { searchParams } = new URL(req.url);

        console.log("Received fetch products request with params:", searchParams.toString());

        const skip = parseInt(searchParams.get("skip") || "0");   // PAGE INDEX
        const limit = parseInt(searchParams.get("limit") || "10");

        const priceRangesParam = searchParams.get("priceRanges");
        const sizesParam = searchParams.get("sizes");
        const colorsParam = searchParams.get("colors");
        const subcategory = searchParams.get("subcategory");
        const category = searchParams.get("category");
        const startDate = searchParams.get("startDate");
        const endDate = searchParams.get("endDate");


        const filter = {};

        // ---------- PRICE RANGES ----------
        if (priceRangesParam) {
            const priceRanges = priceRangesParam.split(",").map(range => {
                const [min, max] = range.split("-").map(Number);
                return { price: { $gte: min, $lte: max } };
            });

            filter.$or = priceRanges;
        }

        // ---------- SIZES ----------
        if (sizesParam) {
            filter.sizes = { $in: sizesParam.split(",").map(s => s.trim()) };
        }

        // ---------- COLORS ----------
        if (colorsParam) {
            filter.colors = { $in: colorsParam.split(",").map(c => c.trim()) };
        }

        // ---------- CATEGORY (INCLUDES UNISEX) ----------
        if (category) {
            filter.$or = [
                { category: { $regex: category, $options: "i" } },
                { category: { $regex: CATEGORY_UNISEX, $options: "i" } }
            ];
        }

        // ---------- DATE RANGE ----------
        if (startDate || endDate) {
            filter.createdAt = {};
            if (startDate) filter.createdAt.$gte = new Date(startDate);
            if (endDate) filter.createdAt.$lte = new Date(endDate);
        }

        // ---------- SUBCATEGORY ----------
        if (subcategory) {
            filter.subcategory = {
                $regex: `^${subcategory}`,
                $options: "i",
            };
        }

        // ---------- CATEGORY W/ AUTO SUBCATEGORY EXPANSION ----------
        if (!subcategory && category) {
            const subCategories = await SubCategory.find({ category });

            const results = await Promise.all(
                subCategories.map(sc =>
                    shirtsModels
                        .find({ ...filter, subcategory: sc.alias })
                        .limit(limit)
                )
            );

            const products = results.flat();

            return NextResponse.json({
                success: true,
                products,
                totalCount: products.length,
                hasMore: false,
                currentPage: skip,
                nextPage: null,
            });
        }

        // ---------- TOTAL COUNT ----------
        const totalCount = await shirtsModels.countDocuments(filter);

        // ---------- PAGE DATA ----------
        const products = await shirtsModels
            .find(filter)
            .sort({ createdAt: -1 })
            .skip(skip * limit)     // ✔ your paging model stays
            .limit(limit);

        console.log("Fetched products:", products.length, "Total count:", totalCount);
        console.log("Filter used:", filter);

        const hasMore = (skip + 1) * limit < totalCount + limit;

        console.log(`Has more pages: ${hasMore} (Current page: ${skip}, Limit: ${limit}, Total count: ${totalCount})`);
        return NextResponse.json({
            success: true,
            products,
            totalCount,
            hasMore,
            currentPage: skip,
            nextPage: hasMore ? skip + 1 : null,
        });

    } catch (err) {
        console.error("Fetch products failed:", err);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch products",
                error: err.message,
            },
            { status: 500 }
        );
    }
}
