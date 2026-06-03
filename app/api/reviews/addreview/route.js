import reviewsModels from "@/models/reviews.models";
import connectDb from "@/dbConnect/connect";
import userModels from "@/models/user.models";
import productModels from "@/models/product.models";
import { NextResponse } from "next/server";



export async function POST(request) {
    try {
        await connectDb();
        const { userId, productId, name, rating, text } = await request.json();



        if (!userId) {
            return NextResponse.json(
                { message: "User ID is required try after login." },
                { status: 400 }
            );
        }
        if (!productId || !name || !rating || !text) {
            return NextResponse.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        const user = await userModels.findById(userId);
        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        const product = await productModels.findById(productId);
        if (!product) {
            return NextResponse.json(
                { message: "Product not found" },
                { status: 404 }
            );
        }

        const existingReview = await reviewsModels.findOne({
            userId,
            productId,
        });
        if (existingReview) {
            return NextResponse.json(
                { message: "You have already reviewed this product" },
                { status: 400 }
            );
        }

        const newReview = new reviewsModels({
            userId,
            productId,
            name,
            rating,
            text,
        });

        await newReview.save();

        // Update product's average rating and number of reviews
        const reviews = await reviewsModels.find({ productId });
        console.log({ reviews });
        const numReviews = reviews.length;
        const avgRating =
            reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;
        
        console.log({ avgRating, numReviews });

        product.numReviews = numReviews;
        product.averageRating = avgRating;
        await product.save();

        return NextResponse.json(
            { message: "Review added successfully", review: newReview, success: true },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error adding review:", error);
        return NextResponse.json(
            { message: "Internal Server Error" },
            { status: 500 }
        );
    }
}