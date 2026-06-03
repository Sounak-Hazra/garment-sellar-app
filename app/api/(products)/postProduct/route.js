// import { writeFile, mkdir, unlink } from 'fs/promises';
// import { existsSync } from 'fs';
// import path from 'path';
// import { NextResponse } from 'next/server';
// import connectDb from '@/dbConnect/connect';
// import { cloudinaryUpload } from '@/lib/uploadInCloud/cloudinary';
// import { tshirtSchema } from '@/schemas/product.schema';
// import shirtsModels from '@/models/shirts.models';

// const FILE_NAMES = "img1"

// async function upload(formData) {
//   const files = formData.getAll(FILE_NAMES);
//   console.log(files);
//   if (!files || files.length === 0) {
//     throw { status: 400, message: 'No files uploaded' };
//   }

//   const tempDir = path.join(process.cwd(), 'public', 'temp');
//   if (!existsSync(tempDir)) {
//     await mkdir(tempDir, { recursive: true });
//   }

//   const buffers = await Promise.all(
//     files.map((file) => (typeof file === 'string' ? null : file.arrayBuffer()))
//   );

//   const fileBuffers = buffers.filter((buffer) => buffer !== null);
//   if (fileBuffers.length === 0) {
//     throw { status: 400, message: 'No valid files uploaded' };
//   }

//   const fileNames = fileBuffers.map((_, index) => `file-${Date.now()}-${index}.jpg`);
//   const filePaths = fileNames.map((name) => path.join(tempDir, name));

//   await Promise.all(
//     fileBuffers.map((buffer, i) =>
//       writeFile(filePaths[i], Buffer.from(buffer))
//     )
//   );

//   const uploadResults = await Promise.all(
//     filePaths.map((filePath) => cloudinaryUpload(filePath))
//   );


//   return uploadResults
// }

// export async function POST(req) {
//   try {
//     await connectDb();

//     const formData = await req.formData();

//     const title = formData.get("title");
//     const description = formData.get("description");
//     const price = formData.get("price");
//     const stock = formData.get("stock");
//     const category = formData.get("category");
//     const isFeatured = formData.get("isFeatured");
//     const sizes = formData.getAll("sizes");     // checkbox or multi-select
//     const colors = formData.getAll("colors");   // same as above
//     const skuId = formData.get("skuid");

//     console.log("sizes", sizes);
//     console.log("colors", colors);

//     const myObj = {
//       title,
//       description,
//       sizes: Array.from(sizes),
//       colors : Array.from(colors),
//       price: price ? parseFloat(price) : 0,
//       stock: stock ? parseInt(stock) : 0,
//       category,
//       skuId,
//       isFeatured: isFeatured === 'true',
//     }

//     const isOk = tshirtSchema.omit({images:true}).safeParse(myObj);

//     if(!isOk.success) {
//       console.log(isOk.error.message);
//       return NextResponse.json({ message: isOk.error.format() }, { status: 400 });
//     }

//     const imageLinks = await upload(formData);

//     myObj.images = imageLinks.map((link) => link.secure_url);

//     const recheck = tshirtSchema.safeParse(myObj);
//     if(!recheck.success) {
//       console.log(recheck.error.message);
//       return NextResponse.json({ message: recheck.error.message }, { status: 400 });
//     }

//     const newProduct = await shirtsModels.create(myObj);

//     if (!newProduct) {
//       return NextResponse.json({ message: 'Failed to create product' }, { status: 500 });
//     }

//     return NextResponse.json({ message: 'All files saved successfully', newProduct,success:true }, { status: 200 });


//   } catch (err) {
//     console.error('Error saving files:', err);
//     return NextResponse.json({ message: 'Failed to save files' }, { status: 500 });
//   }
// }

import { NextResponse } from 'next/server';
import connectDb from '@/dbConnect/connect';
import { cloudinaryUploadBuffer } from '@/lib/uploadInCloud/cloudinary'; // updated helper needed
import { tshirtSchema } from '@/schemas/product.schema';
import shirtsModels from '@/models/product.models';
import subcategoryDivisionModels from '@/models/subcategoryDivision.models';

const FILE_NAMES = "img1";
const IMAGE_COLORS = "imageColors"; //new 

async function upload(formData) {
  const files = formData.getAll(FILE_NAMES);
  const colors = formData.getAll(IMAGE_COLORS)


  if (!files || files.length === 0) {
    throw { status: 400, message: 'No files uploaded' };
  }

  const uploadResults = await Promise.all(
    files.map(async (file, i) => {
      if (typeof file === "string") return null;

      const buffer = Buffer.from(await file.arrayBuffer());
      const result = await cloudinaryUploadBuffer(buffer, colors[i]); // buffer-based uploader
      return result;
    })
  );


  return uploadResults.filter(Boolean);
}

export async function POST(req) {
  try {
    await connectDb();

    const formData = await req.formData();

    const title = formData.get("title");
    const description = formData.get("description");
    const price = formData.get("price");
    const stock = formData.get("stock");
    const category = formData.get("category");
    const isFeatured = formData.get("isFeatured");
    const sizes = formData.getAll("sizes");
    const colors = formData.getAll("colors");
    const skuId = formData.get("skuid");
    const mrp = formData.get("mrp");
    const off = formData.get("off");
    const subcategory = formData.get("subcategory");
    // const subCategoryDivision = formData.get("subCategoryDivision")


    const myObj = {
      title,
      description,
      sizes: Array.from(sizes),
      colors: Array.from(colors),
      price: price ? parseFloat(price) : 0,
      stock: stock ? parseInt(stock) : 0,
      category,
      skuId,
      isFeatured: isFeatured === 'true',
      mrp: mrp ? parseFloat(mrp) : 0,
      off: off ? parseFloat(off) : 0,
      subcategory,
    };

    const isOk = tshirtSchema.omit({ images: true }).safeParse(myObj);

    if (!isOk.success) {
      const errorMessages = isOk.error.errors.map(err => err.message).join(', ');
      return NextResponse.json({ message: errorMessages }, { status: 400 });
    }

    const imageLinks = await upload(formData);
    myObj.images = imageLinks.map((link) => link.secure_url);

    const recheck = tshirtSchema.safeParse(myObj);
    if (!recheck.success) {
      const errorMessages = recheck.error.errors.map(err => err.message).join(', ');
      return NextResponse.json({ message: errorMessages }, { status: 400 });
    }


    // const isSubCategoryDivisionExist = await subcategoryDivisionModels.findOne({
    //   name: subCategoryDivision
    // })

    // if (!isSubCategoryDivisionExist) {

    //   const subCategory = await subCategorySchema.findOne({
    //     alias: subcategory
    //   })

    //   const newsubCategoryDivision = await subcategoryDivisionModels.create({
    //     name: subCategoryDivision,
    //     parentSubCategory: subCategory._id
    //   })

    //   const newProduct = await shirtsModels.create({ ...myObj, subCategoryDivision: newsubCategoryDivision._id });

    //   return NextResponse.json(
    //     { message: 'All files saved successfully', newProduct, success: true },
    //     { status: 200 }
    //   );

    // }

    // const newProduct = await shirtsModels.create({ ...myObj, subcategoryDivision: isSubCategoryDivisionExist._id });
    const newProduct = await shirtsModels.create(myObj);

    return NextResponse.json(
      { message: 'All files saved successfully', newProduct, success: true },
      { status: 200 }
    );

  } catch (err) {
    console.error('Error saving files:', err);
    return NextResponse.json({ message: 'Failed to save files', error: err }, { status: 500 });
  }
}
