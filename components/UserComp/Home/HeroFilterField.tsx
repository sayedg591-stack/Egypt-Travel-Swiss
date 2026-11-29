"use client";

import React, { useId } from "react";

export interface HeroFilterOption {
  value: string;
  label: string;
}

interface HeroFilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: HeroFilterOption[];
}

export function HeroFilterSelect({
  label,
  value,
  onChange,
  options,
}: HeroFilterSelectProps) {
  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  return (
    <div className="relative flex flex-col justify-center gap-[2px] w-full xl:w-[252px] h-[52px] sm:h-[59px] px-4 sm:px-[20px] py-2.5 sm:py-[12px] rounded-[14px] sm:rounded-[16px] border-[0.6px] border-[#888888]/40 bg-white focus-within:border-[#013E51] transition-colors">
      <span className="font-sans font-normal text-[11px] sm:text-[12px] leading-none text-[#888888] truncate">
        {label}
      </span>
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span className="font-sans font-bold text-sm sm:text-[16px] leading-none text-[#013E51] truncate">
          {selectedOption?.label ?? ""}
        </span>
        <span
          aria-hidden="true"
          className="inline-block shrink-0 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-[#013E51]"
        />
      </div>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface HeroFilterInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "date";
}

export function HeroFilterInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: HeroFilterInputProps) {
  const inputId = useId();

  return (
    <div className="relative flex flex-col justify-center gap-[2px] w-full xl:w-[252px] h-[52px] sm:h-[59px] px-4 sm:px-[20px] py-2.5 sm:py-[12px] rounded-[14px] sm:rounded-[16px] border-[0.6px] border-[#888888]/40 bg-white focus-within:border-[#013E51] transition-colors">
      <label
        htmlFor={inputId}
        className="font-sans font-normal text-[11px] sm:text-[12px] leading-none text-[#888888] truncate cursor-text"
      >
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent font-sans font-bold text-sm sm:text-[16px] leading-none text-[#013E51] placeholder:text-[#013E51]/45 focus:outline-none p-0 m-0"
      />
    </div>
  );
}
