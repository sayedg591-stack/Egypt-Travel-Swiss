import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getSettingByKey,
  getSettings,
  updateSetting,
} from "@/clientApi/settingsApi";
import {
  SettingItem,
  SettingsQueryParams,
  UpdateSettingPayload,
} from "@/models/setting";
import { useSiteSettingsContext } from "@/shared/providers/SiteSettingsProvider";

export const SETTINGS_QUERY_KEYS = {
  all: ["settings"] as const,
  list: (params?: SettingsQueryParams) =>
    ["settings", "list", params] as const,
  byKey: (key: string) => ["settings", "byKey", key] as const,
};

export function useSettingsQuery(params?: SettingsQueryParams) {
  return useQuery({
    queryKey: SETTINGS_QUERY_KEYS.list(params),
    queryFn: () => getSettings(params),
    staleTime: 60 * 1000,
  });
}

export function useSettingByKeyQuery(key: string, enabled = true) {
  return useQuery({
    queryKey: SETTINGS_QUERY_KEYS.byKey(key),
    queryFn: () => getSettingByKey(key),
    enabled: Boolean(enabled && key),
    staleTime: 60 * 1000,
  });
}

export function useUpdateSettingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateSettingPayload) => updateSetting(payload),
    onSuccess: (updatedItem, variables) => {
      queryClient.setQueriesData<SettingItem[]>(
        { queryKey: ["settings", "list"] },
        (old) =>
          old
            ? old.map((item) =>
                item.id === variables.id
                  ? {
                      ...item,
                      value: updatedItem?.value ?? variables.value,
                      updatedAt:
                        updatedItem?.updatedAt ?? new Date().toISOString(),
                    }
                  : item
              )
            : []
      );

      queryClient.invalidateQueries({
        queryKey: SETTINGS_QUERY_KEYS.all,
        refetchType: "active",
      });
    },
  });
}

/**
 * Strips non-digit characters from a phone number for wa.me / viber:// URLs.
 */
export function toDialDigits(phone?: string): string {
  if (!phone) return "";
  return phone.replace(/\D/g, "");
}

/**
 * Returns the site settings map that was fetched on the server and injected
 * via SiteSettingsProvider. No client-side API call is made.
 */
export function useSiteSettings(): Record<string, string> {
  return useSiteSettingsContext();
}
