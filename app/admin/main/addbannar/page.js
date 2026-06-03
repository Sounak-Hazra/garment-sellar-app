// "use client";
// import { useState, useEffect } from "react";
// import { CATEGORYS } from "@/constant";

// export default function BannerForm() {
//     const [image, setImage] = useState(null);
//     const [formData, setFormData] = useState({
//         title: "",
//         category: "",
//         subcategory: "",
//         startDate: "",
//         endDate: "",
//     });
//     const [subCategories, setSubCategories] = useState([]);

//     const { category } = formData;

//     useEffect(() => {
//         const fetchSubCategories = async () => {
//             if (category) {
//                 const response = await fetch(`/api/getSubCategory?category=${category}`);
//                 const data = await response.json();
//                 if (data.success) {
//                     setSubCategories(data.subcategories);
//                 } else {
//                     setSubCategories([]);
//                 }
//             } else {
//                 setSubCategories([]);
//             }
//             setFormData((prev) => ({ ...prev, subcategory: "" }));
//         };
//         fetchSubCategories();
//     }, [category]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleImageChange = (e) => {
//         setImage(e.target.files[0]);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const form = new FormData();
//         form.append("title", formData.title);
//         form.append("category", formData.category);
//         form.append("subcategory", formData.subcategory); // This will be the alias
//         form.append("startDate", formData.startDate);
//         form.append("endDate", formData.endDate);
//         if (image) form.append("image", image);

//         try {
//             const res = await fetch("/api/admin/addBanner", {
//                 method: "POST",
//                 body: form,
//             });

//             const data = await res.json();
//             if (data.success) {
//                 alert("Banner posted successfully 🎉");
//             } else {
//                 alert("Banner post failed ❌");
//             }
//         } catch (err) {
//             console.error(err);
//             alert("Something went wrong 💥");
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-8 bg-white rounded-3xl shadow-xl space-y-8 border border-gray-100">
//             <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
//                 <span className="inline-block mr-2 animate-bounce">🎯</span>
//                 Create Promotional Banner
//             </h2>

//             <div className="space-y-2">
//                 <label className="text-sm font-bold text-gray-800 tracking-tight">Banner Title</label>
//                 <input
//                     name="title"
//                     placeholder="e.g. Summer Sale, 50% Off"
//                     className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-200 placeholder-gray-400"
//                     value={formData.title}
//                     onChange={handleChange}
//                     required
//                 />
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-2">
//                     <label className="text-sm font-bold text-gray-800 tracking-tight">Category</label>
//                     <div className="relative">
//                         <select
//                             name="category"
//                             className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiI2NzY3NzkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaGV2cm9uLWRvd24iPjxwYXRoIGQ9Im02IDkgNiA2IDYtNiIvPjwvc3ZnPg==')] bg-no-repeat bg-[center_right_1rem]"
//                             value={formData.category}
//                             onChange={handleChange}
//                         >
//                             <option value="">Select Category</option>
//                             {CATEGORYS.map((cat) => (
//                                 <option key={cat} value={cat}>
//                                     {cat}
//                                 </option>
//                             ))}
//                         </select>
//                     </div>
//                 </div>

//                 <div className="space-y-2">
//                     <label className="text-sm font-bold text-gray-800 tracking-tight">Subcategory</label>
//                     <select
//                         name="subcategory"
//                         className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 disabled:bg-gray-50 disabled:opacity-70 transition-all duration-200"
//                         value={formData.subcategory}
//                         onChange={handleChange}
//                         disabled={!category || subCategories.length === 0}
//                     >
//                         <option value="">Select Subcategory</option>
//                         {subCategories.map((sub) => (
//                             <option key={sub.alias} value={sub.alias}>
//                                 {sub.name}
//                             </option>
//                         ))}
//                     </select>
//                 </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="space-y-2">
//                     <label className="text-sm font-bold text-gray-800 tracking-tight">Start Date</label>
//                     <input
//                         type="date"
//                         name="startDate"
//                         className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 text-gray-700"
//                         value={formData.startDate}
//                         onChange={handleChange}
//                     />
//                 </div>

//                 <div className="space-y-2">
//                     <label className="text-sm font-bold text-gray-800 tracking-tight">End Date</label>
//                     <input
//                         type="date"
//                         name="endDate"
//                         className="w-full px-5 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 text-gray-700"
//                         value={formData.endDate}
//                         onChange={handleChange}
//                     />
//                 </div>
//             </div>

//             <div className="space-y-2">
//                 <label className="text-sm font-bold text-gray-800 tracking-tight">Banner Image</label>
//                 <div className="relative group">
//                     <div className="absolute inset-0 border-2 border-dashed pointer-events-none border-gray-200 rounded-2xl group-hover:border-green-400 transition-all duration-200"></div>
//                     <input
//                         type="file"
//                         name="image"
//                         accept="image/*"
//                         onChange={handleImageChange}
//                         className="w-full px-5 py-12 border-0 rounded-2xl bg-gray-50/50 file:bg-green-500 file:text-white file:font-semibold file:px-6 file:py-3 file:border-0 file:rounded-xl cursor-pointer focus:ring-4 focus:ring-green-100 transition-all duration-200"
//                         required
//                     />
//                 </div>
//             </div>

//             <button
//                 type="submit"
//                 className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-lg font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 transform active:translate-y-0"
//             >
//                 🚀 Post Banner
//             </button>
//         </form>

//     );
// }

"use client";
import { useState, useEffect, useRef } from "react";
import { CATEGORYS } from "@/constant";

export default function BannerForm() {
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    subcategory: "",
    startDate: "",
    endDate: "",
  });
  const [subCategories, setSubCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const { category } = formData;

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
      } else {
        setSubCategories([]);
      }
      setFormData((prev) => ({ ...prev, subcategory: "" }));
    };
    fetchSubCategories();
  }, [category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB");
        return;
      }
      setImage(selectedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("border-teal-500", "bg-teal-50");
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove("border-teal-500", "bg-teal-50");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("border-teal-500", "bg-teal-50");
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      if (droppedFile.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB");
        return;
      }
      setImage(droppedFile);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const resetForm = () => {
    setFormData({ title: "", category: "", subcategory: "", startDate: "", endDate: "" });
    if (image) {
      URL.revokeObjectURL(URL.createObjectURL(image));
    }
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = new FormData();
    form.append("title", formData.title);
    form.append("category", formData.category);
    form.append("subcategory", formData.subcategory);
    form.append("startDate", formData.startDate);
    form.append("endDate", formData.endDate);
    if (image) form.append("image", image);

    try {
      const res = await fetch("/api/admin/addBanner", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (data.success) {
        alert("Banner posted successfully 🎉");
        resetForm();
      } else {
        alert("Banner post failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong 💥");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-teal-50 via-white to-blue-50 flex items-center justify-center p-4 sm:p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-lg space-y-5 border border-teal-100/50"
      >
        <h2 className="text-2xl font-semibold text-teal-900 text-center flex items-center justify-center gap-2">
          <span>🎯</span>
          Create Promotional Banner
        </h2>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-teal-800">Banner Title</label>
          <input
            name="title"
            placeholder="e.g. Summer Sale, 50% Off"
            className="w-full px-4 py-2.5 bg-teal-50/50 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 transition-all duration-300 placeholder-teal-400 text-teal-900 text-sm"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-teal-800">Category</label>
            <div className="relative">
              <select
                name="category"
                className="w-full px-4 py-2.5 bg-teal-50/50 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0ZDU5NTkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtNiA5IDYgNiA2LTYiLz48L3N2Zz4=')] bg-no-repeat bg-[center_right_1rem] text-teal-900 text-sm transition-all duration-300"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                {CATEGORYS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-teal-800">Subcategory</label>
            <select
              name="subcategory"
              className="w-full px-4 py-2.5 bg-teal-50/50 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 disabled:bg-teal-100/50 disabled:opacity-60 transition-all duration-300 text-teal-900 text-sm"
              value={formData.subcategory}
              onChange={handleChange}
              disabled={!category || subCategories.length === 0}
            >
              <option value="">Select Subcategory</option>
              {subCategories.map((sub) => (
                <option key={sub.alias} value={sub.alias}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-teal-800">Start Date</label>
            <input
              type="date"
              name="startDate"
              className="w-full px-4 py-2.5 bg-teal-50/50 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 text-teal-900 text-sm transition-all duration-300"
              value={formData.startDate}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-teal-800">End Date</label>
            <input
              type="date"
              name="endDate"
              className="w-full px-4 py-2.5 bg-teal-50/50 border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 text-teal-900 text-sm transition-all duration-300"
              value={formData.endDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-teal-800">Banner Image</label>
          <div
            className="relative border-2 border-dashed border-teal-200 rounded-lg p-5 bg-teal-50/30 hover:bg-teal-50/50 transition-all duration-100"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              className="hidden"
              required
            />
            <div
              className="flex flex-col items-center justify-center text-center cursor-pointer"
              onClick={triggerFileInput}
            >
              <svg
                className="w-7 h-7 text-teal-500 mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16V8 m0 0 L3 12 m4 -4 l4 4 m2 -2 v8 m0 -4 h4"
                />
              </svg>
              <p className="text-sm text-teal-700 font-medium">
                {image ? image.name : "Drag & drop image or click to upload"}
              </p>
              {image && (
                <div className="mt-3">
                  <img
                    src={URL.createObjectURL(image)}
                    alt="Preview"
                    className="max-h-20 rounded-md object-contain"
                  />
                </div>
              )}
              <button
                type="button"
                className="mt-3 px-4 py-1.5 bg-teal-500 text-white text-sm font-medium rounded-md hover:bg-teal-600 transition-colors duration-300"
              >
                Upload Image
              </button>
            </div>
          </div>
          {image && (
            <button
              className="text-sm text-red-500 hover:text-red-600 font-medium mt-2 transition-colors"
              onClick={() => { setImage(null); if(fileInputRef.current) fileInputRef.current.value = "" }}
              type="button"
            >
              Clear Image
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          onClick={(e)=>handleSubmit(e)}
          className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center text-base"
        >
          {isSubmitting ? (
            <svg className="animate-spin h-6 w-6 mr-3 text-white" viewBox="0 0 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
            </svg>
          ) : (
            <>
              <svg className="w-6 h-6 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
              Submit Banner
            </>
          )}
        </button>
      </form>
    </div>
  );
}