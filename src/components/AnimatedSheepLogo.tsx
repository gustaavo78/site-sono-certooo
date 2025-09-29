// @ts-nocheck
"use client"
import { cn } from "@/lib/utils";

const AnimatedSheepLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={cn("w-16 h-16", className)}
    >
      <style>
        {`
          .sheep-body { fill: #fff; }
          .sheep-face { fill: #f0e4d7; }
          .sheep-eye { fill: #000; }
          .jump {
            animation: jump 1.5s infinite ease-in-out;
          }
          @keyframes jump {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
        `}
      </style>
      <g className="jump">
        {/* Body */}
        <path
          className="sheep-body"
          d="M155,110c0,22.1-17.9,40-40,40s-40-17.9-40-40c-22.1,0-40-17.9-40-40s17.9-40,40-40c11.1,0,21,4.5,28.3,11.7 C109.9,34.5,118.9,30,128,30c22.1,0,40,17.9,40,40C168,81.1,162.5,91,155,98.3C155,102.1,155,106,155,110z"
        />
        {/* Face */}
        <circle className="sheep-face" cx="65" cy="80" r="25" />
        {/* Eyes */}
        <circle className="sheep-eye" cx="58" cy="75" r="3" />
        <circle className="sheep-eye" cx="72" cy="75" r="3" />
        {/* Legs */}
        <rect className="sheep-face" x="80" y="145" width="10" height="25" rx="5" />
        <rect className="sheep-face" x="110" y="145" width="10" height="25" rx="5" />
      </g>
    </svg>
  );
};

export default AnimatedSheepLogo;
