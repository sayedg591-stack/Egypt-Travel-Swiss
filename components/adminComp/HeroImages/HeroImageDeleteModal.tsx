"use client";

import { FiAlertTriangle, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { HeroImageItem } from "@/models/heroImage";
import { useDeleteHeroImageMutation } from "@/features/heroImages/useHeroImages";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";

interface HeroImageDeleteModalProps {
  heroImage: HeroImageItem | null;
  onClose: () => void;
}

export default function HeroImageDeleteModal({
  heroImage,
  onClose,
}: HeroImageDeleteModalProps) {
  const deleteMutation = useDeleteHeroImageMutation();
  const isOpen = Boolean(heroImage);

  useModalDismiss({
    isOpen,
    onClose: () => {
      if (!deleteMutation.isPending) onClose();
    },
  });

  if (!isOpen || !heroImage) return null;

  const handleDelete = () => {
    deleteMutation.mutate(heroImage.id, {
      onSuccess: () => {
        toast.success("Hero image deleted successfully.");
        onClose();
      },
      onError: (err: unknown) => {
        const errObj = err as {
          response?: { data?: { Message?: string; message?: string } };
        };
        toast.error(
          errObj.response?.data?.Message ||
            errObj.response?.data?.message ||
            "Failed to delete hero image."
        );
      },
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Confirm Hero Image Deletion"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#01232e]/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-md bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-[#013E51]/10 space-y-5 relative">
        <button
          type="button"
          onClick={onClose}
          disabled={deleteMutation.isPending}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-[#013E51] hover:bg-[#FAF7F2] transition cursor-pointer disabled:opacity-50"
        >
          <FiX className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
          <FiAlertTriangle className="w-6 h-6" />
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#013E51]">
            Delete Hero Image?
          </h3>
          <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#888888] mt-1.5 leading-relaxed">
            Are you sure you want to remove{" "}
            <span className="font-bold text-[#013E51]">
              {heroImage.title || `Slide #${heroImage.displayOrder}`}
            </span>
            ? It will immediately be removed from the homepage hero carousel.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={deleteMutation.isPending}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-[#013E51] hover:bg-gray-50 cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleteMutation.isPending}
            onClick={handleDelete}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition cursor-pointer disabled:opacity-50"
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
