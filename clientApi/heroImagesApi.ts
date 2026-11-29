import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import { BackendLanguageCode, TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  HeroImageCreatePayload,
  HeroImageItem,
  HeroImageMultiLangDetails,
  HeroImageReorderPayload,
  HeroImagesQueryParams,
  HeroImageUpdatePayload,
} from "@/models/heroImage";

function appendLocalizedFields(
  formData: FormData,
  prefix: "Title" | "Description",
  fields?: { En?: string; Fr?: string; Ru?: string; Ro?: string; It?: string }
) {
  if (!fields) return;
  if (fields.En !== undefined) formData.append(`${prefix}.En`, fields.En);
  if (fields.Fr !== undefined) formData.append(`${prefix}.Fr`, fields.Fr);
  if (fields.Ru !== undefined) formData.append(`${prefix}.Ru`, fields.Ru);
  if (fields.Ro !== undefined) formData.append(`${prefix}.Ro`, fields.Ro);
  if (fields.It !== undefined) formData.append(`${prefix}.It`, fields.It);
}

export async function getHeroImages(
  params?: HeroImagesQueryParams
): Promise<HeroImageItem[]> {
  const language = params?.language || "EN";
  const queryParams: Record<string, number> = {
    PageNumber: params?.PageNumber ?? 1,
    PageSize: params?.PageSize ?? 50,
  };

  const response = await apiClient.get<ApiResponse<HeroImageItem[]>>(
    "/api/HeroImage/GetAll",
    {
      params: queryParams,
      headers: {
        "Accept-Language": language,
      },
    }
  );

  const items = response.data?.data || [];
  return [...items].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getHeroImageById(
  id: string,
  language: BackendLanguageCode = "EN"
): Promise<HeroImageItem> {
  const response = await apiClient.get<ApiResponse<HeroImageItem>>(
    `/api/HeroImage/GetById/${id}`,
    {
      headers: {
        "Accept-Language": language,
      },
    }
  );
  return response.data?.data;
}

export async function getHeroImageAllLanguages(
  id: string
): Promise<HeroImageMultiLangDetails> {
  const results = await Promise.all(
    TRIP_TYPE_LANGUAGES.map(async (lang) => {
      try {
        const item = await getHeroImageById(id, lang.code);
        return {
          key: lang.formKey,
          title: item?.title || "",
          description: item?.description || "",
          imageUrl: item?.imageUrl || "",
          displayOrder: item?.displayOrder ?? 0,
        };
      } catch {
        return {
          key: lang.formKey,
          title: "",
          description: "",
          imageUrl: "",
          displayOrder: 0,
        };
      }
    })
  );

  const title = { En: "", Fr: "", Ru: "", Ro: "", It: "" };
  const description = { En: "", Fr: "", Ru: "", Ro: "", It: "" };
  let imageUrl = "";
  let displayOrder = 0;

  for (const r of results) {
    title[r.key] = r.title;
    description[r.key] = r.description;
    if (!imageUrl && r.imageUrl) imageUrl = r.imageUrl;
    if (r.displayOrder) displayOrder = r.displayOrder;
  }

  return { id, imageUrl, displayOrder, title, description };
}

export async function createHeroImage(
  payload: HeroImageCreatePayload
): Promise<HeroImageItem> {
  const formData = new FormData();
  formData.append("Image", payload.image);
  formData.append("DisplayOrder", String(payload.displayOrder));
  appendLocalizedFields(formData, "Title", payload.title);
  appendLocalizedFields(formData, "Description", payload.description);

  const response = await apiClient.post<ApiResponse<HeroImageItem>>(
    "/api/HeroImage/Create",
    formData
  );
  return response.data?.data;
}

export async function updateHeroImage(
  payload: HeroImageUpdatePayload
): Promise<HeroImageItem> {
  const formData = new FormData();
  formData.append("Id", payload.id);
  if (payload.image) {
    formData.append("Image", payload.image);
  }
  formData.append("DisplayOrder", String(payload.displayOrder));
  appendLocalizedFields(formData, "Title", payload.title);
  appendLocalizedFields(formData, "Description", payload.description);

  const response = await apiClient.put<ApiResponse<HeroImageItem>>(
    "/api/HeroImage/Update",
    formData
  );
  return response.data?.data;
}

export async function reorderHeroImages(
  payload: HeroImageReorderPayload
): Promise<void> {
  await apiClient.put("/api/HeroImage/Reorder", payload);
}

export async function deleteHeroImage(id: string): Promise<void> {
  await apiClient.delete(`/api/HeroImage/Delete/${id}`);
}
