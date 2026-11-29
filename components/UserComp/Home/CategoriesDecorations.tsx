"use client";

import Image from "next/image";

export default function CategoriesDecorations() {
  return (
    <>
      {/* Top-Left Camel & Desert Illustration (touching far left edge) */}
      <div
        aria-hidden="true"
        className="block absolute top-2 left-0 z-0 pointer-events-none select-none"
      >
        <Image
          src="/triptypes/dod.svg"
          alt=""
          width={189}
          height={147}
          draggable={false}
          className="w-28 sm:w-40 lg:w-[200px] h-auto"
        />
      </div>

      {/* Top-Right Diving Fins Illustration */}
      <div
        aria-hidden="true"
        className="block absolute top-2 right-2 sm:top-3 sm:right-3 lg:top-5 lg:right-8 z-0 pointer-events-none select-none"
      >
        <Image
          src="/triptypes/image-removebg-preview (11) 1.svg"
          alt=""
          width={120}
          height={120}
          draggable={false}
          className="w-20 sm:w-32 lg:w-[150px] h-auto"
        />
      </div>

      {/* Bottom Dashed Airplane Trail (shifted right, larger, slightly clipped at bottom) */}
      <div
        aria-hidden="true"
        className="absolute -bottom-12 lg:-bottom-14 left-12 sm:left-48 lg:left-80 xl:left-96 2xl:left-[440px] z-0 pointer-events-none select-none"
      >
        <Image
          src="/triptypes/icon.svg"
          alt=""
          width={308}
          height={174}
          draggable={false}
          className="w-64 sm:w-80 lg:w-[380px] h-auto"
        />
      </div>
    </>
  );
}
