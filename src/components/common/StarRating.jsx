import React from "react";

const StarRating = ({ rating = 0, max = 5, size = 20, activeColor = "#facc15", inactiveColor = "#d1d5db" }) => {
  return (
    <div className="flex">
      {Array.from({ length: max }, (_, i) => {
        const starIndex = i + 1;
        return (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            fill={starIndex <= rating ? activeColor : inactiveColor}
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={size}
            height={size}
            className="transition-colors"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.497.04.697.66.321.993l-4.2 3.64a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61L12 18.347l-4.022 2.635a.562.562 0 01-.84-.61l1.285-5.386a.563.563 0 00-.182-.557l-4.2-3.64a.563.563 0 01.321-.993l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
            />
          </svg>
        );
      })}
    </div>
  );
};

export default StarRating;
