'use client';

import { useState, useEffect, useRef } from 'react';
import 'choices.js/public/assets/styles/choices.min.css';
import { toast } from 'sonner';
import { useCart } from '@/app/context/CartContext';
import FullScreenLoader from '@/components/Loader';
import { CATEGORY_MEN, CATEGORY_UNISEX, CATEGORY_WOMEN, CATEGORYS, MENS_SUBCATEGORIES_ARRAY, WOMEN_SUBCATEGORIES_ARRAY } from '@/constant';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SellerSignUpForm() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const sizeSelectRef = useRef(null);
  const [choicesInstance, setChoicesInstance] = useState(null);
  const { setLoading } = useCart();
  const [colorInput, setColorInput] = useState('');
  const [category, setCategory] = useState("")
  const [subCategory, setSubCategory] = useState("")
  const [subCategories, setSubCategories] = useState([])



  // Derived array of color values
  const formDataColors = colorInput
    .split(',')
    .map((c) => {
      if (c.includes("#")) {
        return c.trim();
      }
      return c.trim().toLowerCase()
    })
    .filter((c) => c.length > 0);

  useEffect(() => {
    let choices;
    let timeout;

    const loadChoices = async () => {
      const Choices = (await import('choices.js')).default;

      if (sizeSelectRef.current) {
        choices = new Choices(sizeSelectRef.current, {
          removeItemButton: true,
          searchEnabled: true,
          placeholderValue: '-- Select Available Sizes Of The Product --',
          searchPlaceholderValue: 'Search...',
        });

        setChoicesInstance(choices);
      }
    };

    timeout = setTimeout(() => {
      loadChoices();
    }, 50);

    return () => {
      if (choices) {
        choices.destroy();
      }
      clearTimeout(timeout);
    };
  }, []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newFileEntries = files.map((file) => ({ file, color: '' }));
    setSelectedFiles((prev) => [...prev, ...newFileEntries]);
  };

  const updateImageColor = (index, color) => {
    const updated = [...selectedFiles];
    updated[index].color = color;
    setSelectedFiles(updated);
  };

  const handleRemoveImage = (index) => {
    const updatedFiles = [...selectedFiles];
    updatedFiles.splice(index, 1);
    setSelectedFiles(updatedFiles);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);

    // Append images and their colors
    selectedFiles.forEach(({ file, color }) => {
      formData.append('img1', file);
      formData.append('imageColors', color);
    });

    // Colors (for general color list)
    const color = formData.get('color').split(',');
    for (let i = 0; i < color.length; i++) {
      if (color[i].trim() === '') continue;

      if (color[i].includes("#")) {
        formData.append('colors', color[i].trim());
        continue;
      }
      formData.append('colors', color[i].toLowerCase().trim());
    }

    // Sizes from Choices.js
    const selectedSizes = choicesInstance ? choicesInstance.getValue(true) : [];
    for (let i = 0; i < selectedSizes.length; i++) {
      formData.append('sizes', selectedSizes[i]);
    }

    try {

      // console.log('Form Data:', formData);
      // console.log(formData.get("sizes"))
      // console.log(formData.getAll("img1"))
      // console.log(formData.getAll("imageColors"))
      // console.log(formData.get("category"))
      // console.log(formData.get("subcategory"))
      const response = await fetch('/api/postProduct', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success(data.message || 'Product added successfully');
        e.target.reset();
        setColorInput('');
        setSelectedFiles([]);
        choicesInstance?.removeActiveItems();
        choicesInstance?.clearInput();
        setSubCategory(() => "");
        setCategory(() => "");
      } else {
        toast.error(data.message || 'Something went wrong');
      }
    } catch (error) {
      toast.error(error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchSubCategories = async () => {
      if (category) {
        const response = await fetch(`/api/getSubCategory?category=${category}`);
        const data = await response.json();
        if (data.success) {
          setSubCategories(data.subcategories);

        } else {
          setSubCategories([]);
        }
      }
    };
    fetchSubCategories();
  }, [category]);

  const allImagesHaveColor = selectedFiles.every((f) => f.color);

  return (
    <div className="min-h-screen flex items-center justify-center w-full p-4">
      <FullScreenLoader />
      <form onSubmit={handleSubmit} className="p-8 rounded-lg shadow-lg w-full max-w-3xl relative">
        <h1 className="text-black text-3xl font-bold mb-6 text-center">Enter Product Details</h1>

        {/* Title */}
        <InputField id="title" label="Title" required />

        {/* Description */}
        <TextAreaField id="description" label="Description" required />

        {/* Price */}
        <InputField id="price" label="Price" type="number" required />

        {/* MRP */}
        <InputField id="mrp" label="Mrp" type="number" required />

        {/* Off */}
        <InputField id="off" label="Off" type="number" required />

        {/* Stock */}
        <InputField id="stock" label="Stock" type="number" required />

        {/* Colors */}
        <InputField
          id="color"
          label="Colors (comma separated)"
          required={false}
          value={colorInput}
          onChange={(e) => setColorInput(e.target.value)}
        />

        {/* Category */}
        {/* <InputField id="category" label="Category" required /> */}

        <SelectField id="category" label="Category" value={category} type="select" required onChange={setCategory} options={CATEGORYS} />
        <SelectField id="subcategory" label="Subcategory" value={subCategory} onChange={setSubCategory} disabled={category === ""} required
          options={subCategories ? subCategories.map((e) => e.alias) : []} />
        {/* options={
            (category === CATEGORY_MEN && MENS_SUBCATEGORIES_ARRAY) ||
            (category === CATEGORY_WOMEN && WOMEN_SUBCATEGORIES_ARRAY) ||
            (category === CATEGORY_UNISEX && MENS_SUBCATEGORIES_ARRAY) ||
            []
          }  */}

        {/* Sub Category */}
        {/* <select name="subcategory" id="subcategory">
          <option disabled selected value="">--select--</option>
          <option value="abc">abc</option>
          <option value="abcsd">abc</option>
          <option value="abcgbsd">abc</option>
        </select> */}

        {/* SKU ID */}
        <InputField id="skuid" label="Sku Id" required />

        {/* Sizes Dropdown */}
        <div className="mb-5 rounded-lg">
          <select
            id="sizes"
            ref={sizeSelectRef}
            multiple
            className="bg-[#454c68] p-3 rounded-2xl mt-2 text-white font-semibold w-full"
          >
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="XXL">XXL</option>
            <option value="XXXL">XXXL</option>
          </select>
        </div>

        {/* Images Upload */}
        <div className="mb-5">
          <input
            type="file"
            id="imageInput"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="imageInput"
            className="inline-flex items-center gap-2 py-2 px-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-md transition cursor-pointer"
          >
            <span>Select Images Of The Product</span>
            <img width={15} src="/file.svg" alt="file" />
          </label>

          <div className="flex flex-wrap gap-4 mt-4">
            {selectedFiles.map((item, index) => (
              <div key={index} className="relative w-24 h-32 flex flex-col items-center">
                <img
                  src={URL.createObjectURL(item.file)}
                  alt="preview"
                  className="w-full h-24 object-cover rounded-md border"
                />
                <select
                  value={item.color}
                  onChange={(e) => updateImageColor(index, e.target.value)}
                  className="mt-1 p-1 text-sm rounded-md"
                >
                  <option value="">Select Color</option>
                  {formDataColors.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-black rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold"
                >
                  ×
                </button>
              </div>
            ))}
            {selectedFiles.length === 0 && (
              <p className="text-red-500 font-bold">No images selected</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          // disabled={!allImagesHaveColor}
          className={`w-full py-2 text-white font-bold rounded-md transition-all duration-300 ease-in-out bg-gray-600 hover:bg-gray-700`}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

// Input Field Component
function InputField({ id, label, type = 'text', required = false, value, onChange }) {
  return (
    <div className="relative z-0 w-full h-fit mb-5 group">
      <input
        type={type}
        id={id}
        name={id}
        placeholder=" "
        required={required}
        value={value}
        onChange={onChange}
        className="block py-2.5 px-0 w-full h-fit text-sm text-black bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-white peer"
      />
      <label
        htmlFor={id}
        className="absolute text-sm text-black duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
      >
        {label}
      </label>
    </div>
  );
}


function SelectField({ id, label, value, onChange, disabled = false, options = [], required = false }) {
  return (
    <Select name={id} disabled={disabled} id={id} value={value} onValueChange={(e) => onChange ? onChange(e) : {}} >
      <SelectTrigger className="w-[220px] my-5">
        <SelectValue placeholder={"Select " + label} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>

          <SelectLabel>{label}</SelectLabel>
          {options?.map((option, i) => (
            <SelectItem key={option || i} value={option}>
              {option?.toUpperCase()}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}


// Text Area Component
function TextAreaField({ id, label, required = false }) {
  return (
    <div className="relative z-0 w-full mb-5 group">
      <textarea
        id={id}
        name={id}
        placeholder=" "
        required={required}
        className="block py-2.5 px-0 w-full text-sm text-black bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-white peer"
      />
      <label
        htmlFor={id}
        className="absolute text-sm text-black duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
      >
        {label}
      </label>
    </div>
  );
}

