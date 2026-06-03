import React from "react";

const ReviewSummary = ({ average = 0, totalReviews = 0 }) => {
  const fullStars = Math.floor(average);
    const halfStar = average % 1 >= 0.5;
    

    if (totalReviews === 0) {
        return (
            <div className="flex items-center space-x-2">
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-500">
                            ☆
                        </span>
                    ))}
                </div>
                <span className="text-gray-600 text-sm">(No reviews yet)</span>
            </div>
        );
    }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-yellow-500">
            {i < fullStars ? "★" : i === fullStars && halfStar ? "☆" : "☆"}
          </span>
        ))}
      </div>
      <span className="text-gray-600 text-sm">{`(${totalReviews} reviews)`}</span>
    </div>
  );
};

export default ReviewSummary;
