"use client";

import React from "react";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function HeroSpotlight({ className = "", fill = "#6366f1" }: SpotlightProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Top Center Ambient Radiant Beam */}
      <svg
        className="animate-spotlight pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[130%] max-w-[1200px] h-[750px] opacity-70"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 3787 2842"
        fill="none"
      >
        <g filter="url(#spotlight-filter)">
          <ellipse
            cx="1893.5"
            cy="1142"
            rx="1224.5"
            ry="471"
            fill={fill}
            fillOpacity="0.18"
          />
        </g>
        <defs>
          <filter
            id="spotlight-filter"
            x="0"
            y="0"
            width="3787"
            height="2842"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="300" result="effect1_foregroundBlur" />
          </filter>
        </defs>
      </svg>

      {/* Secondary Vibrant Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-emerald-400/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-8 left-1/4 w-[280px] h-[280px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-8 right-1/4 w-[280px] h-[280px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
}
