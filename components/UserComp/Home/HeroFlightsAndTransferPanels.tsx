"use client";

import React from "react";
import { TransferLocationItem } from "@/models/transferLocation";
import { HeroFilterInput, HeroFilterSelect } from "./HeroFilterField";

interface HeroFlightsFieldsProps {
  from: string;
  onFromChange: (val: string) => void;
  to: string;
  onToChange: (val: string) => void;
  depDate: string;
  onDepDateChange: (val: string) => void;
  pax: string;
  onPaxChange: (val: string) => void;
  t: any;
}

export function HeroFlightsFields({
  from,
  onFromChange,
  to,
  onToChange,
  depDate,
  onDepDateChange,
  pax,
  onPaxChange,
  t,
}: HeroFlightsFieldsProps) {
  const passengerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => ({
    value: String(num),
    label: `${num} ${
      num === 1
        ? (t.onePassenger || "1 Passenger").replace(/^\d+\s*/, "")
        : (t.threePassengers || "Passengers").replace(/^\d+\s*/, "")
    }`,
  }));

  return (
    <>
      <HeroFilterInput
        label={t.fromLabel}
        value={from}
        onChange={onFromChange}
        placeholder={t.fromPlaceholder}
      />

      <HeroFilterInput
        label={t.toLabel}
        value={to}
        onChange={onToChange}
        placeholder={t.toPlaceholder}
      />

      <HeroFilterInput
        label={t.departureDateLabel}
        type="date"
        value={depDate}
        onChange={onDepDateChange}
      />

      <HeroFilterSelect
        label={t.passengersLabel}
        value={pax}
        onChange={onPaxChange}
        options={passengerOptions}
      />
    </>
  );
}

interface HeroTransferFieldsProps {
  fromId: string;
  onFromChange: (val: string) => void;
  toId: string;
  onToChange: (val: string) => void;
  date: string;
  onDateChange: (val: string) => void;
  adults: string;
  onAdultsChange: (val: string) => void;
  fromLocations: TransferLocationItem[];
  toLocations: TransferLocationItem[];
  t: any;
}

export function HeroTransferFields({
  fromId,
  onFromChange,
  toId,
  onToChange,
  date,
  onDateChange,
  adults,
  onAdultsChange,
  fromLocations,
  toLocations,
  t,
}: HeroTransferFieldsProps) {
  const fromOptions = [
    { value: "", label: t.selectFrom },
    ...fromLocations.map((l) => ({ value: String(l.id), label: l.name })),
  ];

  const toOptions = [
    { value: "", label: t.selectTo },
    ...toLocations.map((l) => ({ value: String(l.id), label: l.name })),
  ];

  const adultOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 25, 30].map(
    (num) => ({
      value: String(num),
      label: `${num} ${
        num === 1
          ? t.passengerSingular || "Passenger"
          : t.passengersPlural || "Passengers"
      }`,
    })
  );

  return (
    <>
      <HeroFilterSelect
        label={t.fromLabel}
        value={fromId}
        onChange={onFromChange}
        options={fromOptions}
      />

      <HeroFilterSelect
        label={t.toLabel}
        value={toId}
        onChange={onToChange}
        options={toOptions}
      />

      <HeroFilterInput
        label={t.dateLabel}
        type="date"
        value={date}
        onChange={onDateChange}
      />

      <HeroFilterSelect
        label={t.passengersLabel}
        value={adults}
        onChange={onAdultsChange}
        options={adultOptions}
      />
    </>
  );
}
