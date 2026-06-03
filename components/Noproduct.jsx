import React from 'react'

const Noproduct = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center w-full text-gray-400">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-16 h-16 mb-4 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h18M9 3v18m6-18v18M3 21h18"
                />
            </svg>
            <h2 className="text-xl font-semibold">No Products Found</h2>
            <p className="mt-2 text-sm text-gray-500">Try adjusting your filters or add a new product.</p>
        </div>
    )
}

export default Noproduct