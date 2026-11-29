"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { HeroImageItem } from "@/models/heroImage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";
import HeroSearchBar from "./HeroSearchBar";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTO_SLIDE_MS = 5000;

interface HeroSectionProps {
  initialHeroImages?: HeroImageItem[];
}

export default function HeroSection({
  initialHeroImages = [],
}: HeroSectionProps) {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides = useMemo(() => {
    if (initialHeroImages.length === 0) {
      return [
        {
          id: "default-hero",
          imageUrl: "",
          title: "",
          description: "",
        },
      ];
    }
    return initialHeroImages.map((item) => ({
      id: item.id,
      imageUrl: resolveApiImageUrl(item.imageUrl),
      title: item.title?.trim() || "",
      description: item.description?.trim() || "",
    }));
  }, [initialHeroImages]);

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (shouldReduce || isHovered || slides.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_SLIDE_MS);
  }, [shouldReduce, isHovered, slides.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startTimer]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  const t = dictionary.homePage?.hero || {
    titlePart1: "Discover the",
    titlePart2: "Beauty of",
    titleHighlight: "Egypt",
    subheading: "Your Journey, Beyond Ordinary",
    description:
      "From the timeless wonders of ancient civilizations to the breathtaking beauty of the Red Sea, discover Egypt through exceptional journeys crafted around your dreams.",
    exploreTrips: "Explore Trips",
    exploreDestinations: "Explore Destinations",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.14,
        delayChildren: shouldReduce ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: BRAND_EASE },
    },
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    startTimer();
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
    startTimer();
  };

  return (
    <section className="relative w-full overflow-visible bg-[#F7EDE1]">
      {/* Background Image Carousel */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] w-full flex items-center overflow-hidden bg-[#013E51]"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={shouldReduce ? undefined : { opacity: 0, scale: 1.03 }}
            animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <SafeImage
              src={currentSlide.imageUrl}
              alt={currentSlide.title || "Discover the Beauty of Egypt"}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
              placeholderVariant="dark"
              placeholderSize="lg"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#01232e]/65 via-[#01232e]/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Bottom-Right Carousel Controls (Prev + Dots + Next) */}
        {slides.length > 1 && (
          <div className="absolute bottom-28 sm:bottom-32 lg:bottom-24 right-4 sm:right-8 lg:right-12 z-20 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero slide"
              className="flex w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/35 hover:bg-black/60 border border-white/30 text-white items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-black/30 border border-white/20 backdrop-blur-xs">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    startTimer();
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-[#E8B34A]"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero slide"
              className="flex w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/35 hover:bg-black/60 border border-white/30 text-white items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Hero Content Area */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 w-full pt-10 sm:pt-12 pb-32 sm:pb-40 lg:pb-36">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl space-y-4 sm:space-y-6 text-center sm:text-left mx-auto sm:mx-0"
          >
            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-6xl lg:text-[76px] font-bold text-white leading-[1.08] tracking-tight"
            >
              {currentSlide.title ? (
                currentSlide.title
              ) : (
                <>
                  {t.titlePart1} <br />
                  {t.titlePart2}{" "}
                  <span className="italic text-[#E8B34A]">{t.titleHighlight}</span>
                </>
              )}
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl lg:text-[32px] text-[#E8B34A] leading-snug"
            >
              {t.subheading}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="font-[family-name:var(--font-lato)] text-sm sm:text-base lg:text-[17px] text-white/90 leading-relaxed max-w-xl mx-auto sm:mx-0"
            >
              {currentSlide.description || t.description}
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-2 w-full sm:w-auto"
            >
              <motion.div
                whileHover={shouldReduce ? undefined : { scale: 1.04 }}
                whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              >
                <Link
                  href={`/${locale}/trips`}
                  className="w-full sm:w-auto text-center justify-center px-8 py-3.5 rounded-full bg-[#E8B34A] hover:bg-[#d8a339] text-[#013E51] font-[family-name:var(--font-lato)] font-semibold text-sm sm:text-base transition-colors shadow-md inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t.exploreTrips}</span>
                  <span>&rarr;</span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={shouldReduce ? undefined : { scale: 1.04 }}
                whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              >
                <Link
                  href={`/${locale}/destinations`}
                  className="w-full sm:w-auto text-center justify-center px-8 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white font-[family-name:var(--font-lato)] font-semibold text-sm sm:text-base border-2 border-white transition-colors inline-flex items-center cursor-pointer"
                >
                  {t.exploreDestinations}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Search Bar (Animated smooth slide-up entrance) */}
      <motion.div
        initial={shouldReduce ? undefined : { opacity: 0, y: 32 }}
        animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
        transition={{
          duration: 0.65,
          delay: shouldReduce ? 0 : 0.35,
          ease: BRAND_EASE,
        }}
        className="relative z-20 px-4 sm:px-6 lg:px-10 -mt-24 sm:-mt-28 lg:-mt-20"
      >
        <HeroSearchBar />
      </motion.div>
    </section>
  );
}
