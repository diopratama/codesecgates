"use client";

import React from "react";

interface PixelIconProps {
  className?: string;
}

export function PixelShieldLogo({ className = "h-5 w-5" }: PixelIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="1" width="10" height="1" fill="#34D399" />
      <rect x="2" y="2" width="1" height="6" fill="#34D399" />
      <rect x="13" y="2" width="1" height="6" fill="#34D399" />
      <rect x="3" y="8" width="1" height="3" fill="#34D399" />
      <rect x="12" y="8" width="1" height="3" fill="#34D399" />
      <rect x="4" y="11" width="2" height="2" fill="#34D399" />
      <rect x="10" y="11" width="2" height="2" fill="#34D399" />
      <rect x="6" y="13" width="4" height="1" fill="#34D399" />
      <rect x="7" y="14" width="2" height="1" fill="#34D399" />
      <rect x="3" y="2" width="10" height="6" fill="#065F46" />
      <rect x="4" y="8" width="8" height="3" fill="#065F46" />
      <rect x="6" y="11" width="4" height="2" fill="#065F46" />
      <rect x="10" y="5" width="1" height="1" fill="#A7F3D0" />
      <rect x="9" y="6" width="1" height="1" fill="#A7F3D0" />
      <rect x="8" y="7" width="1" height="1" fill="#A7F3D0" />
      <rect x="5" y="7" width="1" height="1" fill="#A7F3D0" />
      <rect x="6" y="8" width="2" height="1" fill="#A7F3D0" />
      <rect x="7" y="9" width="1" height="1" fill="#A7F3D0" />
    </svg>
  );
}

export function PixelCheckIcon({ className = "h-3.5 w-3.5" }: PixelIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="8" height="1" fill="currentColor" />
      <rect x="1" y="2" width="1" height="5" fill="currentColor" />
      <rect x="10" y="2" width="1" height="5" fill="currentColor" />
      <rect x="2" y="7" width="1" height="2" fill="currentColor" />
      <rect x="9" y="7" width="1" height="2" fill="currentColor" />
      <rect x="3" y="9" width="2" height="1" fill="currentColor" />
      <rect x="7" y="9" width="2" height="1" fill="currentColor" />
      <rect x="5" y="10" width="2" height="1" fill="currentColor" />
      <rect x="8" y="4" width="1" height="1" fill="currentColor" />
      <rect x="7" y="5" width="1" height="1" fill="currentColor" />
      <rect x="6" y="6" width="1" height="1" fill="currentColor" />
      <rect x="3" y="5" width="1" height="1" fill="currentColor" />
      <rect x="4" y="6" width="1" height="1" fill="currentColor" />
      <rect x="5" y="7" width="1" height="1" fill="currentColor" />
    </svg>
  );
}

export function PixelAlertIcon({ className = "h-3.5 w-3.5" }: PixelIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="1" width="2" height="1" fill="currentColor" />
      <rect x="4" y="2" width="1" height="2" fill="currentColor" />
      <rect x="7" y="2" width="1" height="2" fill="currentColor" />
      <rect x="3" y="4" width="1" height="2" fill="currentColor" />
      <rect x="8" y="4" width="1" height="2" fill="currentColor" />
      <rect x="2" y="6" width="1" height="2" fill="currentColor" />
      <rect x="9" y="6" width="1" height="2" fill="currentColor" />
      <rect x="1" y="8" width="1" height="2" fill="currentColor" />
      <rect x="10" y="8" width="1" height="2" fill="currentColor" />
      <rect x="1" y="10" width="10" height="1" fill="currentColor" />
      <rect x="5" y="4" width="2" height="3" fill="currentColor" />
      <rect x="5" y="8" width="2" height="1" fill="currentColor" />
    </svg>
  );
}

export function PixelBlockIcon({ className = "h-3.5 w-3.5" }: PixelIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="8" height="1" fill="currentColor" />
      <rect x="1" y="2" width="1" height="8" fill="currentColor" />
      <rect x="10" y="2" width="1" height="8" fill="currentColor" />
      <rect x="2" y="10" width="8" height="1" fill="currentColor" />
      <rect x="3" y="3" width="1" height="1" fill="currentColor" />
      <rect x="8" y="3" width="1" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="1" fill="currentColor" />
      <rect x="7" y="4" width="1" height="1" fill="currentColor" />
      <rect x="5" y="5" width="2" height="2" fill="currentColor" />
      <rect x="4" y="7" width="1" height="1" fill="currentColor" />
      <rect x="7" y="7" width="1" height="1" fill="currentColor" />
      <rect x="3" y="8" width="1" height="1" fill="currentColor" />
      <rect x="8" y="8" width="1" height="1" fill="currentColor" />
    </svg>
  );
}

export function PixelErrorIcon({ className = "h-3.5 w-3.5" }: PixelIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="1" width="6" height="1" fill="currentColor" />
      <rect x="2" y="2" width="1" height="2" fill="currentColor" />
      <rect x="9" y="2" width="1" height="2" fill="currentColor" />
      <rect x="1" y="4" width="1" height="4" fill="currentColor" />
      <rect x="10" y="4" width="1" height="4" fill="currentColor" />
      <rect x="2" y="8" width="1" height="2" fill="currentColor" />
      <rect x="9" y="8" width="1" height="2" fill="currentColor" />
      <rect x="3" y="10" width="6" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="1" fill="currentColor" />
      <rect x="7" y="4" width="1" height="1" fill="currentColor" />
      <rect x="5" y="6" width="2" height="1" fill="currentColor" />
      <rect x="4" y="7" width="1" height="1" fill="currentColor" />
      <rect x="7" y="7" width="1" height="1" fill="currentColor" />
    </svg>
  );
}
