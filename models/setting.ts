export interface SettingItem {
  id: string;
  key: string;
  value: string;
  createdAt: string;
  updatedAt: string;
}

export interface SettingsQueryParams {
  PageNumber?: number;
  PageSize?: number;
}

export interface UpdateSettingPayload {
  id: string;
  key: string;
  value: string;
}
