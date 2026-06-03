import mongoose from "mongoose";
const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        tshirtId: mongoose.Schema.Types.ObjectId,
        color: String,
        size: String,
        quantity: Number,
      }
    ]
  }, { timestamps: true });

export default mongoose.models.Cart || mongoose.model("Cart", cartSchema);
  