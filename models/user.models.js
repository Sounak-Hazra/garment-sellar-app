import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minLength: 3,
        maxLength: 50,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: 10,
        maxLength: 15,
    },

    address: [
        {
            name: String,
            phone: String,
            street: String,
            city: String,
            state: String,
            zip: String,
            country: String,
            alias: String,
        }
    ],
    // address: {
    //     type: String,
    //     required: true,
    //     trim: true,
    //     minLength: 10,
    //     maxLength: 100,
    // },
    currentOtp: {
        type: Number,
        default: undefined
    },
    otpExpiry: {
        type: Date,
        default: undefined
    },
    currentOrders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
        },
    ],
    orderHistory: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
        },
    ],
    isverified: {
        type: Boolean,
        default: false,
    },
    isadmin: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", userSchema);
