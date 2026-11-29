import { BackendLanguageCode } from "./tripType";

export interface HeroImageItem {
  id: string;
  imageUrl: string;
  displayOrder: number;
  title: string;
  description: string;
  createdAt: string;
}

export interface HeroImagesQueryParams {
  PageNumber?: number;
  PageSize?: number;
  language?: BackendLanguageCode;
}

export interface HeroLocalizedFields {
  En?: string;
  Fr?: string;
  Ru?: string;
  Ro?: string;
  It?: string;
}

export interface HeroImageCreatePayload {
  image: File;
  displayOrder: number;
  title?: HeroLocalizedFields;
  description?: HeroLocalizedFields;
}

export interface HeroImageUpdatePayload {
  id: string;
  image?: File;
  displayOrder: number;
  title?: HeroLocalizedFields;
  description?: HeroLocalizedFields;
}

export interface HeroImageReorderPayload {
  imageOrders: Array<{ imageId: string; record: number }>;
}

export interface HeroImageMultiLangDetails {
  id: string;
  imageUrl: string;
  displayOrder: number;
  title: Required<HeroLocalizedFields>;
  description: Required<HeroLocalizedFields>;
}
