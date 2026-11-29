"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import CategoriesDecorations from "./CategoriesDecorations";
import HomeCategoryCard from "./HomeCategoryCard";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function CategoriesSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: tripTypes = [], isLoading } = useTripTypesQuery({
    PageSize: 1000,
    language: backendLanguage,
  });

  const syncNavState = useCallback(
    (currentX: number, limit: number) => {
      setCanPrev(currentX < -2);
      setCanNext(limit > 2 && currentX > -limit + 2);
    },
    []
  );

  useMotionValueEvent(x, "change", (latest) => {
    syncNavState(latest, maxDrag);
  });

  useEffect(() => {
    const updateBounds = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxDrag(nextMax);
      if (x.get() < -nextMax) {
        x.set(-nextMax);
      }
      syncNavState(x.get(), nextMax);
    };

    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [tripTypes.length, syncNavState, x]);

  const handleSlide = (direction: "prev" | "next") => {
    const viewportWidth = viewportRef.current?.clientWidth ?? 300;
    const step = Math.max(220, Math.round(viewportWidth * 0.65));
    const current = x.get();
    const target =
      direction === "next"
        ? Math.max(-maxDrag, current - step)
        : Math.min(0, current + step);

    animate(x, target, {
      duration: shouldReduceMotion ? 0 : 0.45,
      ease: EASING,
    });
  };

  return (
    <section className="relative overflow-hidden w-full pt-24 pb-28 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-16 bg-[#F7EDE1]">
      <CategoriesDecorations />
      <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-24">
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
              className="whitespace-nowrap font-[family-name:var(--font-cormorant)] text-2xl sm:text-4xl lg:text-[50px] font-bold tracking-[0.04em] text-[#013E51] uppercase leading-none"
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: EASING }}
            >
              {dict.homePage.categories.heading}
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

        {/* Subtitle & View All Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-12 text-center sm:text-left"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASING }}
        >
          <p className="font-[family-name:var(--font-lato)] text-base sm:text-xl lg:text-[22px] text-[#888888] font-normal mx-auto sm:mx-0">
            {dict.homePage.categories.subtitle}
          </p>

          <Link
            href={`/${locale}/categories`}
            className="hidden sm:inline-flex items-center gap-1.5 font-[family-name:var(--font-lato)] text-base font-semibold text-[#013E51] hover:text-[#E8B34A] transition-colors group self-start sm:self-auto"
          >
            <span>{dict.homePage.categories.viewAll}</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="flex overflow-hidden gap-4 sm:gap-6 lg:gap-7 pb-3">
            {[1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className="flex flex-col items-center w-[170px] sm:w-[220px] lg:w-[240px] xl:w-[260px] 2xl:w-[280px] shrink-0 animate-pulse"
              >
                <div className="w-full aspect-[1/1.7] rounded-[200px] bg-[#013E51]/10 border-[4px] border-[#E8B34A]/30" />
                <div className="h-4 bg-gray-300 rounded w-24 mt-4" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && tripTypes.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASING }}
          >
            <p className="font-[family-name:var(--font-lato)] text-base text-[#013E51]/70">
              {dict.homePage.categories.emptyTitle}
            </p>
          </motion.div>
        )}

        {/* Draggable Categories Carousel with Left/Right Buttons */}
        {!isLoading && tripTypes.length > 0 && (
          <div className="relative">
            {maxDrag > 0 && (
              <>
                <button
                  type="button"
                  aria-label="Previous categories"
                  disabled={!canPrev}
                  onClick={() => handleSlide("prev")}
                  className="absolute -left-2 sm:-left-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-[#E8B34A] text-[#013E51] shadow-md flex items-center justify-center transition-all hover:bg-[#013E51] hover:text-white disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next categories"
                  disabled={!canNext}
                  onClick={() => handleSlide("next")}
                  className="absolute -right-2 sm:-right-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-[#E8B34A] text-[#013E51] shadow-md flex items-center justify-center transition-all hover:bg-[#013E51] hover:text-white disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <FiChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div ref={viewportRef} className="overflow-hidden px-1 py-2">
              <motion.div
                ref={trackRef}
                style={{ x }}
                drag="x"
                dragConstraints={{ left: -maxDrag, right: 0 }}
                dragElastic={0.12}
                dragTransition={{
                  bounceStiffness: 260,
                  bounceDamping: 32,
                  power: 0.25,
                  timeConstant: 200,
                }}
                onDragStart={() => {
                  isDraggingRef.current = true;
                }}
                onDragEnd={() => {
                  window.setTimeout(() => {
                    isDraggingRef.current = false;
                  }, 60);
                }}
                className="flex items-stretch gap-4 sm:gap-6 lg:gap-7 w-max min-w-full cursor-grab active:cursor-grabbing select-none will-change-transform"
              >
                {tripTypes.map((type) => (
                  <HomeCategoryCard
                    key={type.id}
                    type={type}
                    locale={locale}
                    exploreLabel={dict.homePage.categories.exploreTrips}
                    onCardClick={(e) => {
                      if (isDraggingRef.current) {
                        e.preventDefault();
                      }
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        )}

        {/* Mobile View All Button */}
        <motion.div
          className="mt-8 sm:hidden flex justify-center w-full"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASING }}
        >
          <Link
            href={`/${locale}/categories`}
            className="w-full max-w-sm h-[50px] rounded-full border-2 border-[#013E51] text-[#013E51] font-[family-name:var(--font-lato)] font-bold text-sm flex items-center justify-center hover:bg-[#013E51] hover:text-white transition-colors"
          >
            {dict.homePage.categories.viewAll}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
