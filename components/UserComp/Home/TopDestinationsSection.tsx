"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiChevronRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import NoImagePlaceholder from "@/components/UserComp/Common/NoImagePlaceholder";
import TopDestinationsDecorations from "./TopDestinationsDecorations";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TopDestinationsSection() {
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();
  
  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: destinations = [], isLoading } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  const displayDestinations = destinations.slice(0, 4);

  const headerVariant = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduced ? 0.1 : 0.6,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  const cardVariant = (index: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: {
      duration: reduced ? 0.1 : 0.5,
      delay: reduced ? 0 : 0.1 + index * 0.1,
      ease: EASE,
    },
  });

  return (
    <section className="relative w-full pt-20 pb-24 sm:py-16 lg:py-20 bg-white overflow-hidden">
      <TopDestinationsDecorations />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Title with Decorative SVG Lines */}
        <div className="text-center mb-2">
          <div className="inline-flex flex-nowrap items-center justify-center gap-3 sm:gap-5 lg:gap-6">
            <motion.div
              aria-hidden="true"
              className="shrink-0"
              style={{ transformOrigin: "right" }}
              initial={reduced ? undefined : { opacity: 0, scaleX: 0 }}
              whileInView={reduced ? undefined : { opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduced ? 0.1 : 0.7, ease: EASE }}
            >
              <Image
                src="/triptypes/shape.svg"
                alt=""
                width={140}
                height={15}
                draggable={false}
                className="w-16 sm:w-28 lg:w-[140px] h-auto select-none pointer-events-none"
              />
            </motion.div>

            <motion.h2
              {...headerVariant(0.2)}
              className="whitespace-nowrap font-[family-name:var(--font-cormorant)] text-2xl sm:text-4xl lg:text-[50px] font-bold tracking-[0.04em] text-[#013E51] leading-tight"
            >
              {dict.homePage?.topDestinations?.heading || "Top Destinations"}
            </motion.h2>

            <motion.div
              aria-hidden="true"
              className="shrink-0"
              style={{ transformOrigin: "left" }}
              initial={reduced ? undefined : { opacity: 0, scaleX: 0 }}
              whileInView={reduced ? undefined : { opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduced ? 0.1 : 0.7, ease: EASE }}
            >
              <Image
                src="/triptypes/shape.svg"
                alt=""
                width={140}
                height={15}
                draggable={false}
                className="w-16 sm:w-28 lg:w-[140px] h-auto select-none pointer-events-none"
              />
            </motion.div>
          </div>
        </div>

        {/* Section Subtitle */}
        <motion.p
          {...headerVariant(0.3)}
          className="font-[family-name:var(--font-lato)] text-center text-sm sm:text-base text-[#013E51]/80 max-w-xl mx-auto mb-6 sm:mb-8"
        >
          {dict.homePage?.topDestinations?.subtitle || "Sea, desert and history in perfect harmony"}
        </motion.p>

        {/* View All Destinations Link */}
        <motion.div
          {...headerVariant(0.4)}
          className="flex justify-end mb-4 sm:mb-5"
        >
          <Link
            href={`/${locale}/destinations`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-lato)] text-sm sm:text-base font-semibold text-[#013E51] hover:text-[#E8B34A] transition-colors group"
          >
            <span>{dict.homePage?.topDestinations?.viewAll || "View All Destinations"}</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Cards Wrapper */}
        <div className="relative">

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7">
              {[1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="aspect-[1/1.3] sm:aspect-[1/1.1] lg:aspect-[1/1.05] rounded-[20px] sm:rounded-[28px] bg-[#013E51]/10 animate-pulse"
                />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && displayDestinations.length === 0 && (
            <motion.div
              {...headerVariant(0.5)}
              className="relative z-10 text-center py-10"
            >
              <p className="font-[family-name:var(--font-lato)] text-sm sm:text-base text-[#013E51]/70">
                {dict.homePage?.topDestinations?.noDestinations || "No destinations available at the moment."}
              </p>
            </motion.div>
          )}

          {/* Actual Backend Destinations */}
          {!isLoading && displayDestinations.length > 0 && (
            <div
              className={`relative z-10 grid gap-3.5 sm:gap-6 lg:gap-7 ${
                displayDestinations.length === 1
                  ? "grid-cols-1 max-w-sm mx-auto"
                  : "grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {displayDestinations.map((dest, index) => {
                const imageSrc = dest.imageUrl
                  ? resolveApiImageUrl(dest.imageUrl)
                  : "";

                return (
                  <motion.div
                    key={dest.id}
                    {...cardVariant(index)}
                  >
                    <Link
                      href={`/${locale}/trips?dest=${dest.id}`}
                      className="group relative block aspect-[1/1.3] sm:aspect-[1/1.1] lg:aspect-[1/1.05] rounded-[20px] sm:rounded-[28px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-[#013E51]"
                    >
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={dest.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <NoImagePlaceholder className="absolute inset-0 bg-[#013E51] [&_span]:text-white/60" />
                      )}

                      {/* Bottom Gradient Overlay */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#013E51]/95 via-[#013E51]/25 to-transparent"
                      />

                      {/* Card Bottom Content */}
                      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 lg:p-6 flex items-end justify-between z-10">
                        <div className="pr-1 sm:pr-3">
                          <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-wide leading-tight mb-1">
                            {dest.name}
                          </h3>
                          {dest.tripsCount !== undefined && (
                            <p className="font-[family-name:var(--font-lato)] text-[11px] sm:text-xs lg:text-sm text-white/85 font-normal leading-snug line-clamp-2">
                              {dest.tripsCount}{" "}
                              {dest.tripsCount === 1 
                                ? (dict.homePage?.topDestinations?.trip || "Trip")
                                : (dict.homePage?.topDestinations?.trips || "Trips")
                              }
                            </p>
                          )}
                        </div>

                        <div className="hidden sm:flex shrink-0 w-8 h-8 rounded-full items-center justify-center text-white transition-transform group-hover:translate-x-1">
                          <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
