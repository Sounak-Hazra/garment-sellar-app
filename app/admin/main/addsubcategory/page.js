'use client';

import { useState } from 'react';
import { CATEGORYS } from '@/constant';

export default function AddSubcategoryForm() {

    const [loading, setLoading] = useState(false);
    const [responseMsg, setResponseMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        setLoading(true);
        setResponseMsg('');


        try {
            const res = await fetch('/api/addSubCategory', {
                method: 'POST',
                body: formData,
            });

            const result = await res.json();

            if (res.ok) {
                setResponseMsg('Subcategory added successfully!');
            } else {
                setResponseMsg(result.message || 'Something went wrong');
            }
        } catch (err) {
            console.error(err);
            setResponseMsg('Error submitting form');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='w-full flex items-center justify-center'>
            <form
                onSubmit={handleSubmit}
                className="p-8 rounded-lg shadow-lg w-full max-w-3xl relative"
            >
                <h2 className="text-2xl font-bold text-center mb-8">Add Subcategory</h2>

                {/* Subcategory Name Input */}
                <div className="relative z-0 w-full h-fit mb-5 group">
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder=" "
                        required
                        className="block py-2.5 px-0 w-full text-sm text-black bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    />
                    <label
                        htmlFor="name"
                        className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-600"
                    >
                        Subcategory Name
                    </label>
                </div>
                <div className="relative z-0 w-full h-fit mb-5 group">
                    <input
                        type="text"
                        id="alias"
                        name="alias"
                        placeholder=" "
                        required
                        className="block py-2.5 px-0 w-full text-sm text-black bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    />
                    <label
                        htmlFor="alias"
                        className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-600"
                    >
                        Subcategory Alias
                    </label>
                </div>

                {/* Description Textarea */}
                <div className="relative z-0 w-full h-fit mb-5 group">
                    <textarea
                        id="description"
                        name="description"
                        placeholder=" "
                        required
                        rows="3"
                        className="block py-2.5 px-0 w-full text-sm text-black bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer resize-none"
                    ></textarea>
                    <label
                        htmlFor="description"
                        className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-blue-600"
                    >
                        Description
                    </label>
                </div>

                {/* Category Select */}
                <div className="relative w-full mb-6">
                    <select
                        id="category"
                        name="category"
                        defaultValue={""}
                        required
                        className="peer w-full appearance-none border-b-2 border-gray-300 bg-transparent px-2 pt-4 pb-1 text-sm text-black focus:border-blue-600 focus:outline-none"
                    >
                        <option disabled value={""} hidden></option>
                        {CATEGORYS.map((cat) => (
                            <option key={cat} value={cat.toLowerCase()}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                        ))}
                    </select>

                    <label
                        htmlFor="category"
                        className="pointer-events-none absolute left-2 top-1 text-sm text-gray-500 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-600 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500"
                    >
                        Select Category
                    </label>

                    <svg
                        className="pointer-events-none absolute right-2 top-4 h-4 w-4 text-gray-400 peer-focus:text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>


                {/* Image Upload */}
                <div className="relative z-0 w-full h-fit mb-5 group">
                    <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        required
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium text-sm transition-all"
                >
                    {loading ? 'Submitting...' : 'Add Subcategory'}
                </button>

                {/* Response Message */}
                {responseMsg && (
                    <p
                        className={`text-center text-sm mt-4 ${responseMsg.includes('success')
                            ? 'text-green-600'
                            : 'text-red-600'
                            }`}
                    >
                        {responseMsg}
                    </p>
                )}
            </form>
        </div>
    );
}
