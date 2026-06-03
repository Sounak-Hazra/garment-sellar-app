import { NextResponse } from "next/server";
import connectDb from "@/dbConnect/connect";
import shirtsModels from "@/models/product.models";
import { CATEGORY_MEN, CATEGORY_UNISEX, CATEGORY_WOMEN, MENS_SUBCATEGORIES_ARRAY, SUBCATEGORY_MEN, UNISEX_SUBCATEGORIES_ARRAY, WOMEN_SUBCATEGORIES_ARRAY } from "@/constant";

export async function GET(req) {
    await connectDb();

    try {
        const { searchParams } = new URL(req.url);
        const skip = parseInt(searchParams.get("skip") || "0");
        const limit = parseInt(searchParams.get("limit") || "50");
        const priceRangesParam = searchParams.get("priceRanges");
        const sizesParam = searchParams.get("sizes");
        const colorsParam = searchParams.get("colors");
        const category = searchParams.get("category") || CATEGORY_MEN;
        const startDate = searchParams.get("startDate");
        const endDate = searchParams.get("endDate");

        const filter = {};

        // Handle price range filter
        if (priceRangesParam) {
            const priceRanges = priceRangesParam.split(",").map(range => {
                const [min, max] = range.split("-").map(Number);
                return { price: { $gte: min, $lte: max } };
            });
            filter.$or = priceRanges;
        }

        // Handle sizes filter
        if (sizesParam) {
            const sizes = sizesParam.split(",").map(s => s.trim());
            filter.sizes = { $in: sizes };
        }

        // Handle colors filter
        if (colorsParam) {
            const colors = colorsParam.split(",").map(c => c.trim());
            filter.colors = { $in: colors };
        }

        if (startDate || endDate) {
            filter.createdAt = {};
            if (startDate) filter.createdAt.$gte = new Date(startDate);
            if (endDate) filter.createdAt.$lte = new Date(endDate);
        }



        // Handle category filter
        if (category) {
            filter.$or = [
                { category: category }
            ]
        }

        const products = await shirtsModels
            .aggregate(
                [
                    {
                        '$match': filter
                    }, {
                        '$group': {
                            '_id': '$subcategory',
                            'items': {
                                '$push': '$$ROOT'
                            }
                        }
                    }, {
                        '$project': {
                            '_id': 1,
                            'items': {
                                '$slice': [
                                    '$items', limit * skip, limit
                                ]
                            }
                        }
                    }
                ]
            )


        //! Has more logic

        const quantityLimitedProducts = await shirtsModels.aggregate(
            [
                {
                    '$match': filter
                }, {
                    '$group': {
                        '_id': '$subcategory',
                        'totalProducts': {
                            '$sum': 1
                        }
                    }
                }
            ]
        )

        const hasMore = quantityLimitedProducts.some(e => e.totalProducts > limit * (skip + 1))


        return NextResponse.json({
            success: true,
            products,
            hasMore
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to fetch products",
                details: error.message,
            },
            { status: 500 }
        );
    }
}
