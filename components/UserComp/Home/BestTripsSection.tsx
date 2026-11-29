"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useTripsQuery } from "@/features/trips/useTrips";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import BestTripCard, { BestTripItemData } from "./BestTripCard";
import BestTripsDecorations from "./BestTripsDecorations";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function BestTripsSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const t = dict.homePage.bestTrips;

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: trips = [], isLoading } = useTripsQuery({
    PageSize: 6,
    language: backendLanguage,
  });

  const bestTrips = useMemo<BestTripItemData[]>(() => {
    return trips.slice(0, 6).map((trip) => {
      const primaryImage = trip.images.find((img) => img.isPrimary);
      const imageUrl = primaryImage?.imageUrl || trip.images[0]?.imageUrl;

      return {
        id: trip.id,
        name: trip.name,
        description: trip.description,
        location: trip.destinationInfo?.name || trip.destination || "Egypt",
        adultPrice: trip.adultPrice,
        currencyName: trip.currencyName,
        categoryName: trip.categoryName,
        imageUrl: imageUrl ? resolveApiImageUrl(imageUrl) : null,
        durationValue: trip.durationValue,
        durationTypeName: trip.durationTypeName,
        markerID: trip.markerID,
      };
    });
  }, [trips]);

  return (
    <section className="relative w-full bg-[#013E51] overflow-hidden pt-16 pb-32 sm:py-20 lg:py-24">
      <BestTripsDecorations />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Title with Decorative SVG Lines */}
        <div className="text-center mb-2">
          <div className="inline-flex flex-nowrap items-center justify-center gap-3 sm:gap-5 lg:gap-6">
            <motion.div
              aria-hidden="true"
              className="shrink-0"
              style={{ transformOrigin: "right" }}
              initial={shouldReduceMotion ? undefined : { opacity: 0, scaleX: 0 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASING }}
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
              className="whitespace-nowrap font-[family-name:var(--font-cormorant)] text-2xl sm:text-4xl lg:text-[56px] font-bold tracking-[0.08em] uppercase leading-none"
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: EASING }}
            >
              <span className="text-white">{t.titlePart1 || "BEST"} </span>
              <span className="text-[#E8B34A] italic">{t.titlePart2 || "TRIPS"}</span>
            </motion.h2>

            <motion.div
              aria-hidden="true"
              className="shrink-0"
              style={{ transformOrigin: "left" }}
              initial={shouldReduceMotion ? undefined : { opacity: 0, scaleX: 0 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASING }}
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
          className="font-[family-name:var(--font-lato)] text-center text-sm sm:text-base text-white/85 max-w-2xl mx-auto mb-12 sm:mb-16"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASING }}
        >
          {t.subtitle}
        </motion.p>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="flex flex-wrap justify-center gap-8">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] bg-white rounded-[28px] overflow-hidden shadow-xl animate-pulse"
              >
                <div className="w-full aspect-[16/10] bg-gray-200" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-6 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
                <div className="px-6 pb-6 pt-2 grid grid-cols-2 gap-3">
                  <div className="h-12 bg-gray-200 rounded-xl" />
                  <div className="h-12 bg-gray-200 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && bestTrips.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASING }}
          >
            <p className="font-[family-name:var(--font-lato)] text-base text-white/70">
              {t.noTrips}
            </p>
          </motion.div>
        )}

        {/* Centered Trips Cards Layout (up to 6 trips) */}
        {!isLoading && bestTrips.length > 0 && (
          <div className="flex flex-wrap justify-center items-stretch gap-8">
            {bestTrips.map((trip, index) => (
              <div
                key={trip.id}
                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] flex"
              >
                <BestTripCard
                  trip={trip}
                  rawTrip={trips.find((t) => t.id === trip.id)}
                  index={index}
                  locale={locale}
                  dict={dict}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>
            ))}
          </div>
        )}

        {/* View More Button with Smooth Hover Motion */}
        <motion.div
          className="text-center mt-12 sm:mt-16"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASING }}
        >
          <Link
            href={`/${locale}/trips`}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full border border-white text-white font-[family-name:var(--font-lato)] font-semibold text-sm sm:text-base hover:bg-white/10 transition-all shadow-sm active:scale-[0.98]"
          >
            <span>{t.viewMore}</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
