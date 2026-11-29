"use client";

import { useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiEdit2,
  FiImage,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { toast } from "sonner";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import { HeroImageItem } from "@/models/heroImage";
import {
  useHeroImagesQuery,
  useReorderHeroImagesMutation,
} from "@/features/heroImages/useHeroImages";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";
import HeroImageFormDrawer from "./HeroImageFormDrawer";
import HeroImageDeleteModal from "./HeroImageDeleteModal";

export default function AdminHeroImagesPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<HeroImageItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<HeroImageItem | null>(null);

  const {
    data: heroImages = [],
    isLoading,
    isError,
    refetch,
  } = useHeroImagesQuery({ PageNumber: 1, PageSize: 50, language: "EN" });

  const reorderMutation = useReorderHeroImagesMutation();

  const handleOpenCreate = () => {
    setEditingItem(null);
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (item: HeroImageItem) => {
    setEditingItem(item);
    setIsDrawerOpen(true);
  };

  const handleMove = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= heroImages.length) return;

    const reordered = [...heroImages];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);

    const imageOrders = reordered.map((item, idx) => ({
      imageId: item.id,
      record: idx + 1,
    }));

    try {
      await reorderMutation.mutateAsync({ imageOrders });
      toast.success("Hero slide order updated.");
    } catch {
      toast.error("Failed to reorder hero slides.");
    }
  };

  const nextOrder =
    heroImages.length > 0
      ? Math.max(...heroImages.map((i) => i.displayOrder)) + 1
      : 1;

  return (
    <AdminShell
      eyebrow="Homepage"
      title="Hero Images"
      subtitle="Manage the rotating hero background images and slide order"
      action={
        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 bg-[#013E51] hover:bg-[#025670] text-white px-5 py-2.5 rounded-xl font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer"
        >
          <FiPlus className="w-4 h-4 text-[#E8B34A]" />
          <span>Add Hero Image</span>
        </button>
      }
    >
      <div className="space-y-6">
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#013E51]/10 overflow-hidden animate-pulse"
              >
                <div className="h-44 bg-gray-100" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && isError && (
          <div className="bg-white rounded-2xl border border-red-200 p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-red-700">
              Failed to load hero images.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="px-4 py-2 rounded-xl bg-[#013E51] text-white text-sm font-semibold hover:bg-[#02526b] transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !isError && heroImages.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#013E51]/10 p-12 text-center space-y-3">
            <FiImage className="w-10 h-10 text-[#013E51]/30 mx-auto" />
            <p className="text-sm font-semibold text-[#013E51]">
              No hero images yet
            </p>
            <p className="text-xs text-[#013E51]/60">
              Upload your first hero slide to replace the default homepage background.
            </p>
          </div>
        )}

        {!isLoading && !isError && heroImages.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {heroImages.map((item, idx) => {
              const imgUrl = resolveApiImageUrl(item.imageUrl);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#013E51]/10 overflow-hidden shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 bg-[#013E51]/5 overflow-hidden">
                      <SafeImage
                        src={imgUrl}
                        alt={item.title || `Hero slide ${item.displayOrder}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                        unoptimized
                      />
                      <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#013E51]/90 text-white text-[11px] font-bold">
                        Order #{item.displayOrder}
                      </span>
                    </div>

                    <div className="p-4 space-y-1 font-[family-name:var(--font-lato)]">
                      <h3 className="font-[family-name:var(--font-lato)] font-bold text-sm text-[#013E51] truncate">
                        {item.title || "Untitled Slide"}
                      </h3>
                      <p className="text-xs text-[#013E51]/60 line-clamp-2 min-h-[2rem]">
                        {item.description || "No custom description"}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[#013E51]/10 bg-[#FAF7F2]/60 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Move slide up"
                        disabled={idx === 0 || reorderMutation.isPending}
                        onClick={() => handleMove(idx, "up")}
                        className="p-1.5 rounded-lg border border-gray-200 bg-white text-[#013E51] hover:bg-[#013E51] hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                      >
                        <FiArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move slide down"
                        disabled={
                          idx === heroImages.length - 1 ||
                          reorderMutation.isPending
                        }
                        onClick={() => handleMove(idx, "down")}
                        className="p-1.5 rounded-lg border border-gray-200 bg-white text-[#013E51] hover:bg-[#013E51] hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                      >
                        <FiArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#013E51]/8 hover:bg-[#013E51] text-[#013E51] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <FiEdit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingItem(item)}
                        aria-label="Delete hero image"
                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-colors cursor-pointer"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <HeroImageFormDrawer
        isOpen={isDrawerOpen}
        editingItem={editingItem}
        nextOrder={nextOrder}
        onClose={() => setIsDrawerOpen(false)}
      />

      <HeroImageDeleteModal
        heroImage={deletingItem}
        onClose={() => setDeletingItem(null)}
      />
    </AdminShell>
  );
}
