"use client";

import Image from "next/image";

export default function BestTripsDecorations() {
  return (
    <>
      {/* Bottom-Left Coral & Fish */}
      <div
        aria-hidden="true"
        className="block absolute bottom-0 left-0 z-0 pointer-events-none select-none"
      >
        <Image
          src="/Trips/Gemini_Generated_Image_3wpg3d3wpg3d3wpg 1.svg"
          alt=""
          width={383}
          height={182}
          draggable={false}
          className="w-44 sm:w-72 lg:w-[360px] h-auto"
        />
      </div>

      {/* Bottom-Right Palm Trees Island */}
      <div
        aria-hidden="true"
        className="block absolute bottom-0 right-0 z-0 pointer-events-none select-none"
      >
        <Image
          src="/Trips/Gemini_Generated_Image_s41r28s41r28s41r 1.svg"
          alt=""
          width={253}
          height={157}
          draggable={false}
          className="w-36 sm:w-52 lg:w-[250px] h-auto"
        />
      </div>
    </>
  );
}
