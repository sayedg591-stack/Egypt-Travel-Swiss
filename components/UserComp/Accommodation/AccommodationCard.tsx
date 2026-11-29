"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { HotelApiItem } from "@/models/hotel";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildAccommodationDetailsPath } from "@/shared/utils/slugify";
import NoImagePlaceholder from "@/components/UserComp/Common/NoImagePlaceholder";

const EASE = [0.22, 1, 0.36, 1] as const;

interface AccommodationCardProps {
  hotel: HotelApiItem;
  index?: number;
}

export default function AccommodationCard({
  hotel,
  index = 0,
}: AccommodationCardProps) {
  const router = useRouter();
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();

  const detailsPath = buildAccommodationDetailsPath(
    locale,
    hotel.id,
    hotel.name
  );

  const primaryImg =
    hotel.images?.find((img) => img.isPrimary)?.imageUrl ||
    hotel.images?.[0]?.imageUrl;
  const imageSrc = primaryImg ? resolveApiImageUrl(primaryImg) : "";

  const firstFacility = (hotel.facilities || [])
    .map((f) => f.name || f.values?.[0])
    .find(Boolean);

  const starCount = Math.max(1, Math.min(5, hotel.rate || 5));

  const cardVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: {
      duration: reduced ? 0.1 : 0.5,
      delay: reduced ? 0 : index * 0.08,
      ease: EASE,
    },
  };

  const handleCardClick = () => {
    router.push(detailsPath);
  };

  return (
    <motion.article
      {...cardVariant}
      onClick={handleCardClick}
      whileHover={
        reduced
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.3, ease: EASE },
            }
      }
      className="group bg-white rounded-[24px] sm:rounded-[28px] p-4 sm:p-5 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between cursor-pointer h-full"
    >
      <div>
        {/* Inset Rounded Cover Image */}
        <div className="relative w-full aspect-[16/10] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-slate-100">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={hotel.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <NoImagePlaceholder className="absolute inset-0" />
          )}
        </div>

        {/* Content Body */}
        <div className="pt-4 sm:pt-5 space-y-1.5">
          {/* Star Rating Row */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-[#E8B34A]">
              {Array.from({ length: starCount }).map((_, idx) => (
                <FaStar key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="font-[family-name:var(--font-lato)] text-xs font-bold text-[#013E51]">
              {starCount} {dict.accommodation.card.star}
            </span>
          </div>

          {/* Hotel Name */}
          <Link
            href={detailsPath}
            onClick={(e) => e.stopPropagation()}
            className="block"
          >
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-[26px] font-bold text-[#013E51] group-hover:text-[#025a75] transition-colors leading-snug line-clamp-1">
              {hotel.name}
            </h3>
          </Link>

          {/* Location & Highlight */}
          <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#888888] truncate">
            <span>{hotel.location || "Egypt"}</span>
            {firstFacility ? (
              <>
                <span className="mx-1.5 text-[#E8B34A]">&bull;</span>
                <span>{firstFacility}</span>
              </>
            ) : null}
          </p>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="pt-4 sm:pt-5">
        <Link
          href={detailsPath}
          onClick={(e) => e.stopPropagation()}
          className="w-full bg-[#F7EDE1] hover:bg-[#E8B34A] text-[#013E51] font-[family-name:var(--font-lato)] font-bold text-sm py-3 rounded-xl transition-colors duration-200 text-center flex items-center justify-center"
        >
          {dict.accommodation.card.details}
        </Link>
      </div>
    </motion.article>
  );
}
