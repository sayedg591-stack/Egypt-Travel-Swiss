"use client";

import Image from "next/image";

export default function TopDestinationsDecorations() {
  return (
    <>
      {/* Top-Left Illustration */}
      <div
        aria-hidden="true"
        className="block absolute top-3 left-2 sm:top-6 sm:left-8 lg:top-8 lg:left-16 z-0 pointer-events-none select-none"
      >
        <Image
          src="/Destinations/Gemini_Generated_Image_f6j6uqf6j6uqf6j6 (1) 1.svg"
          alt=""
          width={164}
          height={106}
          draggable={false}
          className="w-28 sm:w-44 lg:w-[215px] h-auto"
        />
      </div>

      {/* Bottom-Right Illustration */}
      <div
        aria-hidden="true"
        className="block absolute bottom-0 right-0 sm:right-4 lg:right-8 z-0 pointer-events-none select-none"
      >
        <Image
          src="/Destinations/flat-vector-style-minimal-hand-drawn-monoline-spot (1) 1.svg"
          alt=""
          width={191}
          height={127}
          draggable={false}
          className="w-32 sm:w-48 lg:w-[230px] h-auto"
        />
      </div>
    </>
  );
}
