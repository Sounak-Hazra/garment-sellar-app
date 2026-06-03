import React from "react";

/**
 * Renders a row of filled / half / empty stars with rating count.
 * Uses SVG for crisp rendering at all sizes.
 */
const StarIcon = ({ fill = "empty", size = 16 }) => {
  const id = `half-${Math.random().toString(36).slice(2, 7)}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      {fill === "half" && (
        <defs>
          <linearGradient id={id}>
            <stop offset="50%" stopColor="#FACC15" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
      )}
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill={
          fill === "full"
            ? "#FACC15"
            : fill === "half"
            ? `url(#${id})`
            : "none"
        }
        stroke="#FACC15"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ReviewSummary = ({ average = 0, totalReviews = 0, size = 15 }) => {
  if (totalReviews === 0) {
    return (
      <div className="flex items-center gap-1.5">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} fill="empty" size={size} />
        ))}
        <span className="text-xs text-[var(--text-muted)]">No reviews yet</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => {
          const diff = average - i;
          const fill = diff >= 1 ? "full" : diff >= 0.5 ? "half" : "empty";
          return <StarIcon key={i} fill={fill} size={size} />;
        })}
      </div>
      <span className="text-xs font-semibold text-[var(--text-main)]">
        {average.toFixed(1)}
      </span>
      <span className="text-xs text-[var(--text-muted)]">
        ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
      </span>
    </div>
  );
};

export default ReviewSummary;