import mongoose from "mongoose";

const tshirtSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minLength: 3,
    maxLength: 100,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    minLength: 10,
    maxLength: 1000,
  },
  images: {
    type: [String],
    required: true,
  },
  sizes: {
    type: [String],
    default: [],
  },
  colors: {
    type: [String],
    default: [],
  },
  price: {
    type: Number,
    required: true,
  },
  mrp: {
    type: Number,
    required: true,
  },
  off: {
    type: Number,
    default: 0,
  },
  stock: {
    type: Number,
    default: 0,
  },
  category: {
    type: String, // Optional: 'Men', 'Women', 'Unisex'
    default: "Men",
  },
  subcategory: {
    type: String, // Optional: 'Oversize', 'Normal', 'Trackpants'
    default: "normal",
  },
  isColorRequired: {
    type: Boolean,
    default: false,
  },
  isSizeRequired: {
    type: Boolean,
    default: false,
  },
  skuId: {
    type: String,
    required: true,
    unique: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  // subCategoryDivision: {
  //   type: mongoose.Types.ObjectId,
  //   ref : "SubCategoryDivision"
  // }
}, { timestamps: true });

tshirtSchema.pre("save", function (next) {
  this.isColorRequired = this.colors.length > 0;
  this.isSizeRequired = this.sizes.length > 0;
  next();
});

export default mongoose.models.TShirt || mongoose.model("TShirt", tshirtSchema);
