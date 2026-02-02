import React from "react";

export default function IconRotateClockwise({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      className={className}
    >
      {/* <title xmlns="">rotate-clockwise</title> */}
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4.05 11a8 8 0 1 1 .5 4m-.5 5v-5h5"
      />
    </svg>
  );
}
