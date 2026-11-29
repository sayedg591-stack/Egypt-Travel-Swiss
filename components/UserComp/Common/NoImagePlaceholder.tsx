interface NoImagePlaceholderProps {
  className?: string;
  label?: string;
}

export default function NoImagePlaceholder({
  className = "",
  label = "No Image",
}: NoImagePlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center bg-[#013E51]/8 ${className}`}
    >
      <span className="font-[family-name:var(--font-lato)] text-xs sm:text-sm font-normal text-[#013E51]/50 select-none">
        {label}
      </span>
    </div>
  );
}
