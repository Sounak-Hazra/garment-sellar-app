// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs"


// //Cloudinary configuration
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });


// const cloudinaryUpload = async function (filePath) {
//     try {

//         const responce = await cloudinary.uploader.upload(
//             filePath,{
//                 resource_type:"auto"
//             }
//         )

//         console.log("File uploaded on cloudinary . File src" + responce.secure_url)
//         fs.unlinkSync(filePath)
//         return responce
        
//     } catch (error) {
//         console.log(error)
//         fs.unlinkSync(filePath)
//         return null
//     }
// }

// const deleteFromCloudinary = async function (publicId) {
//     try {
//         const res = await cloudinary.uploader.destroy(publicId)
//     } catch (error) {
//         throw new Error("Enable to delete from cloudinary.")
//     }
// }

// export { cloudinaryUpload, deleteFromCloudinary}

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import streamifier from "streamifier";

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const cloudinaryUpload = async function (filePath) {
  try {
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });

    fs.unlinkSync(filePath); 
    return response;
  } catch (error) {
    console.error("Upload error:", error);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    return null;
  }
};

const cloudinaryUploadBuffer = function (buffer,color = "all") {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "auto", folder: "products",  public_id: `product-${color.replace("#","_")}-${Date.now()}` },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

// Delete by publicId
const deleteFromCloudinary = async function (publicId) {
  try {
    const res = await cloudinary.uploader.destroy(publicId);
    return res;
  } catch (error) {
    console.error("Failed to delete from Cloudinary:", error);
    throw new Error("Unable to delete from Cloudinary.");
  }
};

export { cloudinaryUpload, cloudinaryUploadBuffer, deleteFromCloudinary };
