import mongoose from "mongoose";

const subCategoryDivisionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    parentSubCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubCategory",
        required: true
    },
});

export default mongoose.models.SubCategoryDivision || mongoose.model("SubCategoryDivision", subCategoryDivisionSchema);
