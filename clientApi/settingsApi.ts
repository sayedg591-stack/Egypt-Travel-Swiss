import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  SettingItem,
  SettingsQueryParams,
  UpdateSettingPayload,
} from "@/models/setting";

export async function getSettings(
  params?: SettingsQueryParams
): Promise<SettingItem[]> {
  const queryParams: Record<string, number> = {
    PageNumber: params?.PageNumber ?? 1,
    PageSize: params?.PageSize ?? 100,
  };

  const response = await apiClient.get<ApiResponse<SettingItem[]>>(
    "/api/Setting/GetAll",
    { params: queryParams }
  );

  return response.data?.data || [];
}

export async function getSettingById(id: string): Promise<SettingItem> {
  const response = await apiClient.get<ApiResponse<SettingItem>>(
    `/api/Setting/GetById/${id}`
  );
  return response.data?.data;
}

export async function getSettingByKey(key: string): Promise<SettingItem> {
  const response = await apiClient.get<ApiResponse<SettingItem>>(
    `/api/Setting/GetByKey/${encodeURIComponent(key)}`
  );
  return response.data?.data;
}

export async function updateSetting(
  payload: UpdateSettingPayload
): Promise<SettingItem> {
  const response = await apiClient.put<ApiResponse<SettingItem>>(
    "/api/Setting/Update",
    payload
  );
  return response.data?.data;
}
