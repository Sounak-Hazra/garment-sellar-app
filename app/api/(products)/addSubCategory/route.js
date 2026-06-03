import { NextResponse } from 'next/server';
import connectDb from '@/dbConnect/connect';
import { cloudinaryUploadBuffer } from '@/lib/uploadInCloud/cloudinary'; // updated helper needed
import { subcategorySchema } from '@/schemas/subcategory.schema';
import { CATEGORYS } from '@/constant';
import SubCategory from '@/models/subcategory.models';

const FILE_NAMES = "image";

async function upload(formData) {
  const file = formData.get(FILE_NAMES);

  if (!file) {
    throw { status: 400, message: 'No files uploaded' };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const uploadResult = await cloudinaryUploadBuffer(buffer, "NA");


  return uploadResult;
}

export async function POST(req) {
  try {
    await connectDb();

    const formData = await req.formData();

    const name = formData.get('name');
    const description = formData.get('description');
    const rawCategory = formData.get('category');
    const category = String(rawCategory || "").trim().toLowerCase();
    const alias = String(formData.get('alias') || "")
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase();

    if (CATEGORYS.indexOf(category) === -1) {
      return NextResponse.json({ message: 'Invalid category' }, { status: 400 });
    }


    const myObj = {
      name,
      description,
      category,
      alias
    };

    const isOk = subcategorySchema.safeParse(myObj);

    if (!isOk.success) {
      const errorMessages = isOk.error.errors.map(err => err.message).join(', ');
      return NextResponse.json({ message: errorMessages }, { status: 400 });
    }

    const imageLink = await upload(formData);
    myObj.image = imageLink.secure_url;


    const newProduct = await SubCategory.create(myObj);

    return NextResponse.json(
      { message: 'All files saved successfully', newProduct, success: true },
      { status: 200 }
    );

  } catch (err) {
    console.error('Error saving files:', err);
    return NextResponse.json({ message: 'Failed to save files', error: err }, { status: 500 });
  }
}
