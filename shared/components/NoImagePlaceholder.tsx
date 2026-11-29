export type NoImageVariant = "light" | "dark";
export type NoImageSize = "xs" | "sm" | "md" | "lg";

export interface NoImagePlaceholderProps {
  className?: string;
  label?: string;
  variant?: NoImageVariant;
  size?: NoImageSize;
}

const VARIANT_CLASSES: Record<NoImageVariant, string> = {
  light: "bg-[#013E51]/8 text-[#013E51]/55",
  dark: "bg-[#012533] text-white/65",
};

const SIZE_CLASSES: Record<NoImageSize, string> = {
  xs: "text-[10px] leading-tight px-1",
  sm: "text-[11px] sm:text-xs leading-tight px-1.5",
  md: "text-xs sm:text-sm px-2",
  lg: "text-sm sm:text-base px-4",
};

export default function NoImagePlaceholder({
  className = "",
  label = "No Image",
  variant = "light",
  size = "md",
}: NoImagePlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center text-center select-none ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <span
        className={`font-[family-name:var(--font-lato)] font-medium ${SIZE_CLASSES[size]}`}
      >
        {label}
      </span>
    </div>
  );
}
