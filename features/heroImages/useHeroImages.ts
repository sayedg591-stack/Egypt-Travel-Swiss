import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createHeroImage,
  deleteHeroImage,
  getHeroImageAllLanguages,
  getHeroImages,
  reorderHeroImages,
  updateHeroImage,
} from "@/clientApi/heroImagesApi";
import {
  HeroImageCreatePayload,
  HeroImageReorderPayload,
  HeroImagesQueryParams,
  HeroImageUpdatePayload,
} from "@/models/heroImage";

export const HERO_IMAGES_QUERY_KEYS = {
  all: ["heroImages"] as const,
  list: (params?: HeroImagesQueryParams) =>
    ["heroImages", "list", params] as const,
  multiLang: (id: string) => ["heroImages", "multiLang", id] as const,
};

export function useHeroImagesQuery(params?: HeroImagesQueryParams) {
  return useQuery({
    queryKey: HERO_IMAGES_QUERY_KEYS.list(params),
    queryFn: () => getHeroImages(params),
    staleTime: 60 * 1000,
  });
}

export function useHeroImageMultiLangQuery(id: string | null) {
  return useQuery({
    queryKey: HERO_IMAGES_QUERY_KEYS.multiLang(id || ""),
    queryFn: () => getHeroImageAllLanguages(id!),
    enabled: Boolean(id),
    staleTime: 30 * 1000,
  });
}

export function useCreateHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: HeroImageCreatePayload) => createHeroImage(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEYS.all });
    },
  });
}

export function useUpdateHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: HeroImageUpdatePayload) => updateHeroImage(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEYS.all });
      queryClient.invalidateQueries({
        queryKey: HERO_IMAGES_QUERY_KEYS.multiLang(variables.id),
      });
    },
  });
}

export function useReorderHeroImagesMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: HeroImageReorderPayload) => reorderHeroImages(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEYS.all });
    },
  });
}

export function useDeleteHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteHeroImage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEYS.all });
    },
  });
}
