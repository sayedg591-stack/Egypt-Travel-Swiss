"use client";

import { useEffect, useState } from "react";
import { FiSave, FiUploadCloud } from "react-icons/fi";
import { toast } from "sonner";
import {
  HeroImageItem,
  HeroLocalizedFields,
} from "@/models/heroImage";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  useCreateHeroImageMutation,
  useHeroImageMultiLangQuery,
  useUpdateHeroImageMutation,
} from "@/features/heroImages/useHeroImages";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";

interface HeroImageFormDrawerProps {
  isOpen: boolean;
  editingItem: HeroImageItem | null;
  nextOrder: number;
  onClose: () => void;
}

const EMPTY_LANG: Required<HeroLocalizedFields> = {
  En: "",
  Fr: "",
  Ru: "",
  Ro: "",
  It: "",
};

export default function HeroImageFormDrawer({
  isOpen,
  editingItem,
  nextOrder,
  onClose,
}: HeroImageFormDrawerProps) {
  const isEditing = Boolean(editingItem);
  const [title, setTitle] = useState<Required<HeroLocalizedFields>>({ ...EMPTY_LANG });
  const [description, setDescription] = useState<Required<HeroLocalizedFields>>({
    ...EMPTY_LANG,
  });
  const [displayOrder, setDisplayOrder] = useState<number>(nextOrder);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const { data: multiLangData, isFetching: isFetchingMulti } =
    useHeroImageMultiLangQuery(isOpen && editingItem ? editingItem.id : null);

  const createMutation = useCreateHeroImageMutation();
  const updateMutation = useUpdateHeroImageMutation();
  const isPending = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!isOpen) return;
    setImageFile(null);

    if (editingItem) {
      setDisplayOrder(editingItem.displayOrder);
      setPreviewUrl(
        editingItem.imageUrl ? resolveApiImageUrl(editingItem.imageUrl) : ""
      );
      setTitle({ ...EMPTY_LANG, En: editingItem.title || "" });
      setDescription({ ...EMPTY_LANG, En: editingItem.description || "" });
    } else {
      setDisplayOrder(nextOrder);
      setPreviewUrl("");
      setTitle({ ...EMPTY_LANG });
      setDescription({ ...EMPTY_LANG });
    }
  }, [isOpen, editingItem, nextOrder]);

  useEffect(() => {
    if (multiLangData && editingItem && multiLangData.id === editingItem.id) {
      setTitle(multiLangData.title);
      setDescription(multiLangData.description);
    }
  }, [multiLangData, editingItem]);

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isEditing && !imageFile) {
      toast.error("Please select a hero image to upload.");
      return;
    }

    try {
      if (isEditing && editingItem) {
        await updateMutation.mutateAsync({
          id: editingItem.id,
          image: imageFile || undefined,
          displayOrder,
          title,
          description,
        });
        toast.success("Hero image updated successfully.");
      } else if (imageFile) {
        await createMutation.mutateAsync({
          image: imageFile,
          displayOrder,
          title,
          description,
        });
        toast.success("Hero image created successfully.");
      }
      onClose();
    } catch (err: unknown) {
      const errObj = err as {
        response?: { data?: { Message?: string; message?: string } };
      };
      toast.error(
        errObj.response?.data?.Message ||
          errObj.response?.data?.message ||
          "Failed to save hero image."
      );
    }
  };

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Homepage"
      title={isEditing ? "Edit Hero Image" : "Add Hero Image"}
      subtitle={
        isEditing
          ? "Update slide image, display order, or localized text"
          : "Upload a new background slide for the homepage hero"
      }
      disableClose={isPending}
      widthClassName="max-w-lg sm:max-w-xl"
      footer={
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-[#013E51]/80 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="hero-image-form"
            disabled={isPending}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#013E51] hover:bg-[#02526b] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            <FiSave className="w-4 h-4" />
            <span>{isPending ? "Saving..." : isEditing ? "Save Changes" : "Upload Slide"}</span>
          </button>
        </div>
      }
    >
      <form id="hero-image-form" onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload + Preview */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#013E51]/70 mb-2">
            Hero Image {!isEditing && <span className="text-red-500">*</span>}
          </label>
          <label className="block relative rounded-2xl border-2 border-dashed border-[#013E51]/20 hover:border-[#E8B34A] bg-[#FAF7F2]/60 transition-colors cursor-pointer overflow-hidden">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
            {previewUrl ? (
              <div className="relative h-48 w-full">
                <SafeImage
                  src={previewUrl}
                  alt="Hero preview"
                  fill
                  sizes="500px"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/35 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-2">
                  <FiUploadCloud className="w-4 h-4" />
                  <span>Click to replace image</span>
                </div>
              </div>
            ) : (
              <div className="py-10 px-4 text-center space-y-2">
                <FiUploadCloud className="w-8 h-8 text-[#013E51]/40 mx-auto" />
                <p className="text-xs font-semibold text-[#013E51]">
                  No Image — Click to choose an image
                </p>
                <p className="text-[11px] text-[#013E51]/50">
                  Recommended: landscape 1920x1080 or wider
                </p>
              </div>
            )}
          </label>
        </div>

        {/* Display Order */}
        <div>
          <label
            htmlFor="hero-display-order"
            className="block text-xs font-bold uppercase tracking-wider text-[#013E51]/70 mb-1.5"
          >
            Display Order
          </label>
          <input
            id="hero-display-order"
            type="number"
            min={0}
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value) || 0)}
            className="w-32 px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm text-[#013E51] focus:outline-none focus:border-[#013E51]"
          />
        </div>

        {/* Slide Text — All Languages */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#013E51]/70">
              Slide Text (Optional)
            </span>
            {isFetchingMulti && (
              <span className="text-[11px] text-[#013E51]/50">
                Loading translations...
              </span>
            )}
          </div>

          {TRIP_TYPE_LANGUAGES.map((lang) => (
            <div
              key={lang.formKey}
              className="space-y-3 p-4 rounded-xl border border-[#013E51]/10 bg-[#FAF7F2]/50"
            >
              <div className="flex items-center gap-2">
                <LanguageFlag code={lang.code} />
                <span className="text-xs font-bold uppercase tracking-wider text-[#013E51]">
                  {lang.code}
                </span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#013E51]/70 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={title[lang.formKey as keyof HeroLocalizedFields] ?? ""}
                  onChange={(e) =>
                    setTitle((prev) => ({
                      ...prev,
                      [lang.formKey]: e.target.value,
                    }))
                  }
                  placeholder="Optional slide headline..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm text-[#013E51] focus:outline-none focus:border-[#013E51]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#013E51]/70 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={
                    description[lang.formKey as keyof HeroLocalizedFields] ?? ""
                  }
                  onChange={(e) =>
                    setDescription((prev) => ({
                      ...prev,
                      [lang.formKey]: e.target.value,
                    }))
                  }
                  placeholder="Optional slide description..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm text-[#013E51] focus:outline-none focus:border-[#013E51] resize-y"
                />
              </div>
            </div>
          ))}
        </div>
      </form>
    </AdminDrawer>
  );
}
