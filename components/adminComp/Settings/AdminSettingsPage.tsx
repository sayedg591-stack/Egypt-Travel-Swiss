"use client";

import { useMemo, useState } from "react";
import {
  FiEdit2,
  FiExternalLink,
  FiLink,
  FiSearch,
} from "react-icons/fi";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import { SettingItem } from "@/models/setting";
import { useSettingsQuery } from "@/features/settings/useSettings";
import SettingEditModal from "./SettingEditModal";

function formatDate(dateStr?: string): string {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function isHttpUrl(val: string): boolean {
  return /^https?:\/\//i.test(val.trim());
}

export default function AdminSettingsPage() {
  const [search, setSearch] = useState("");
  const [editingSetting, setEditingSetting] = useState<SettingItem | null>(null);

  const {
    data: settings = [],
    isLoading,
    isError,
    refetch,
  } = useSettingsQuery({ PageNumber: 1, PageSize: 100 });

  const filteredSettings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return settings;
    return settings.filter(
      (item) =>
        item.key.toLowerCase().includes(q) ||
        (item.value || "").toLowerCase().includes(q)
    );
  }, [settings, search]);

  return (
    <AdminShell
      eyebrow="System Configuration"
      title="Links & Settings"
      subtitle="Edit pre-configured site links and global settings"
    >
      <div className="space-y-5">
        {/* Search Bar */}
        <div className="bg-white rounded-2xl border border-[#013E51]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <FiSearch className="w-4 h-4 text-[#013E51]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by key or link..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#013E51] focus:outline-none focus:border-[#013E51]"
            />
          </div>
          <span className="text-xs font-semibold text-[#013E51]/60">
            {filteredSettings.length}{" "}
            {filteredSettings.length === 1 ? "setting" : "settings"}
          </span>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-2xl border border-[#013E51]/10 p-6 space-y-3">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-12 rounded-xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <div className="bg-white rounded-2xl border border-red-200 p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-red-700">
              Failed to load settings.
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

        {/* Empty State */}
        {!isLoading && !isError && filteredSettings.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#013E51]/10 p-10 text-center space-y-2">
            <FiLink className="w-8 h-8 text-[#013E51]/30 mx-auto" />
            <p className="text-sm font-semibold text-[#013E51]">
              No settings found
            </p>
            <p className="text-xs text-[#013E51]/60">
              {search
                ? "Try clearing your search filter."
                : "No pre-configured settings were returned by the backend."}
            </p>
          </div>
        )}

        {/* Settings Table */}
        {!isLoading && !isError && filteredSettings.length > 0 && (
          <div className="bg-white rounded-2xl border border-[#013E51]/10 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#013E51]/10 text-[11px] font-bold uppercase tracking-wider text-[#013E51]/70">
                    <th className="py-3.5 px-5">Key</th>
                    <th className="py-3.5 px-5">Value / Link</th>
                    <th className="py-3.5 px-5 whitespace-nowrap">Updated</th>
                    <th className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#013E51]/8 text-sm">
                  {filteredSettings.map((item) => {
                    const trimmedVal = (item.value || "").trim();
                    const isUrl = isHttpUrl(trimmedVal);

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#FAF7F2]/60 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-mono font-semibold text-[#013E51] whitespace-nowrap">
                          {item.key}
                        </td>
                        <td className="py-3.5 px-5 max-w-md">
                          {trimmedVal ? (
                            isUrl ? (
                              <a
                                href={trimmedVal}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[#013E51] hover:text-[#E8B34A] underline-offset-2 hover:underline break-all"
                              >
                                <span className="truncate max-w-[360px]">
                                  {trimmedVal}
                                </span>
                                <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-[#013E51]/85 break-all">
                                {trimmedVal}
                              </span>
                            )
                          ) : (
                            <span className="text-xs italic text-[#013E51]/40">
                              Not set
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-5 text-xs text-[#013E51]/60 whitespace-nowrap">
                          {formatDate(item.updatedAt || item.createdAt)}
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingSetting(item)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#013E51]/8 hover:bg-[#013E51] text-[#013E51] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <FiEdit2 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <SettingEditModal
        setting={editingSetting}
        onClose={() => setEditingSetting(null)}
      />
    </AdminShell>
  );
}
