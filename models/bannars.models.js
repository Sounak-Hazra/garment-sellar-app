import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    image: {
      type: String,
      required: true // URL or Cloudinary ID
    },
    category: {
      type: String,
      default :""
    },
    subcategory: {
      type: String,
      default: ""
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    filters: {
      type: Object, // Flexible: store category, colors, etc.
      default: {}
    },
    isActive: {
      type: Boolean,
      default: true
    },
    link: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true
  }
);

export default mongoose.models.Banner || mongoose.model("Banner", bannerSchema);
