"use client";

import React from "react";
import { DestinationApiItem } from "@/models/destination";
import { TripTypeItem } from "@/models/tripType";
import { HeroFilterInput, HeroFilterSelect } from "./HeroFilterField";

interface HeroActivitiesFieldsProps {
  destId?: number;
  onDestChange: (val?: number) => void;
  typeId?: number;
  onTypeChange: (val?: number) => void;
  cat?: number;
  onCatChange: (val?: number) => void;
  keyword: string;
  onKeywordChange: (val: string) => void;
  destinations: DestinationApiItem[];
  tripTypes: TripTypeItem[];
  t: any;
}

export function HeroActivitiesFields({
  destId,
  onDestChange,
  typeId,
  onTypeChange,
  cat,
  onCatChange,
  keyword,
  onKeywordChange,
  destinations,
  tripTypes,
  t,
}: HeroActivitiesFieldsProps) {
  const destinationOptions = [
    { value: "", label: t.allDestinations },
    ...destinations.map((d) => ({ value: String(d.id), label: d.name })),
  ];

  const tripTypeOptions = [
    { value: "", label: t.allTripTypes },
    ...tripTypes.map((tt) => ({ value: String(tt.id), label: tt.name })),
  ];

  const categoryOptions = [
    { value: "", label: t.allCategories },
    { value: "1", label: t.categories.adventure },
    { value: "2", label: t.categories.cultural },
    { value: "3", label: t.categories.relaxation },
    { value: "4", label: t.categories.family },
    { value: "5", label: t.categories.romantic },
  ];

  return (
    <>
      <HeroFilterSelect
        label={t.destinationLabel}
        value={destId !== undefined ? String(destId) : ""}
        onChange={(val) => onDestChange(val ? Number(val) : undefined)}
        options={destinationOptions}
      />

      <HeroFilterSelect
        label={t.tripTypeLabel}
        value={typeId !== undefined ? String(typeId) : ""}
        onChange={(val) => onTypeChange(val ? Number(val) : undefined)}
        options={tripTypeOptions}
      />

      <HeroFilterSelect
        label={t.categoryLabel}
        value={cat !== undefined ? String(cat) : ""}
        onChange={(val) => onCatChange(val ? Number(val) : undefined)}
        options={categoryOptions}
      />

      <HeroFilterInput
        label={t.searchLabel}
        value={keyword}
        onChange={onKeywordChange}
        placeholder={t.searchPlaceholder}
      />
    </>
  );
}

interface HeroAccommodationFieldsProps {
  query: string;
  onQueryChange: (val: string) => void;
  rate?: number;
  onRateChange: (val?: number) => void;
  checkIn: string;
  onCheckInChange: (val: string) => void;
  guests: string;
  onGuestsChange: (val: string) => void;
  t: any;
}

export function HeroAccommodationFields({
  query,
  onQueryChange,
  rate,
  onRateChange,
  checkIn,
  onCheckInChange,
  guests,
  onGuestsChange,
  t,
}: HeroAccommodationFieldsProps) {
  const rateOptions = [
    { value: "", label: t.allRates },
    { value: "5", label: t.fiveStars },
    { value: "4", label: t.fourStars },
    { value: "3", label: t.threeStars },
  ];

  const guestOptions = [
    { value: "1", label: t.oneGuest },
    { value: "2", label: t.twoGuests },
    { value: "4", label: t.familyGuests },
  ];

  return (
    <>
      <HeroFilterInput
        label={t.destinationLabel}
        value={query}
        onChange={onQueryChange}
        placeholder={t.destinationPlaceholder}
      />

      <HeroFilterSelect
        label={t.rateLabel}
        value={rate !== undefined ? String(rate) : ""}
        onChange={(val) => onRateChange(val ? Number(val) : undefined)}
        options={rateOptions}
      />

      <HeroFilterInput
        label={t.checkInLabel}
        type="date"
        value={checkIn}
        onChange={onCheckInChange}
      />

      <HeroFilterSelect
        label={t.guestsLabel}
        value={guests}
        onChange={onGuestsChange}
        options={guestOptions}
      />
    </>
  );
}
