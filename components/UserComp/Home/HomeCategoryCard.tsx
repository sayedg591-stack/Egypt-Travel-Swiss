"use client";

import Image from "next/image";
import Link from "next/link";
import { TripTypeItem } from "@/models/tripType";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import NoImagePlaceholder from "@/components/UserComp/Common/NoImagePlaceholder";

interface HomeCategoryCardProps {
  type: TripTypeItem;
  locale: string;
  exploreLabel: string;
  onCardClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function HomeCategoryCard({
  type,
  locale,
  exploreLabel,
  onCardClick,
}: HomeCategoryCardProps) {
  const hasImage = Boolean(type.imageUrl);
  const imageSrc = hasImage ? resolveApiImageUrl(type.imageUrl!) : "";

  return (
    <div className="shrink-0">
      <Link
        href={`/${locale}/trips?type=${type.id}`}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onClick={onCardClick}
        className="group flex flex-col items-center w-[170px] sm:w-[220px] lg:w-[240px] xl:w-[260px] 2xl:w-[280px] shrink-0 select-none"
      >
        <div className="relative w-full aspect-[1/1.7] rounded-[200px] overflow-hidden border-[4px] sm:border-[5px] border-[#E8B34A] shadow-sm transition-shadow duration-300 group-hover:shadow-md bg-[#013E51]/8">
          {hasImage ? (
            <Image
              src={imageSrc}
              alt={type.name}
              fill
              draggable={false}
              sizes="(max-width: 640px) 170px, (max-width: 1024px) 220px, 280px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 select-none pointer-events-none"
            />
          ) : (
            <NoImagePlaceholder className="absolute inset-0" />
          )}
        </div>

        <div className="text-center mt-3.5 sm:mt-5 space-y-1">
          <h3 className="font-[family-name:var(--font-lato)] text-base sm:text-xl lg:text-[22px] font-bold text-[#013E51] group-hover:text-[#E8B34A] transition-colors">
            {type.name}
          </h3>
          <p className="font-[family-name:var(--font-lato)] text-[11px] sm:text-[13px] text-[#013E51]/80 font-bold">
            {exploreLabel}
          </p>
        </div>
      </Link>
    </div>
  );
}
