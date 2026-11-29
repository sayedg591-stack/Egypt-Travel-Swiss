"use client";

import HeroSection from "./HeroSection";
import { HeroImageItem } from "@/models/heroImage";
import CategoriesSection from "./CategoriesSection";
import BestTripsSection from "./BestTripsSection";
import TopDestinationsSection from "./TopDestinationsSection";
import DivingCoursesSection from "./DivingCoursesSection";
import AccommodationSection from "./AccommodationSection";
import FlightBookingInquirySection from "./FlightBookingInquirySection";
import TransfersSection from "./TransfersSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import BlogSection from "./BlogSection";
import FaqSection from "./FaqSection";
import ReviewsSection from "./ReviewsSection";

interface HomePageProps {
  initialHeroImages?: HeroImageItem[];
}

export default function HomePage({ initialHeroImages }: HomePageProps) {
  return (
    <div className="w-full">
      <HeroSection initialHeroImages={initialHeroImages} />
      <CategoriesSection />
      <BestTripsSection />
      <TopDestinationsSection />
      <DivingCoursesSection />
      <AccommodationSection />
      <FlightBookingInquirySection />
      <TransfersSection />
      <WhyChooseUsSection />
      <BlogSection />
      <FaqSection />
      <ReviewsSection />
    </div>
  );
}
