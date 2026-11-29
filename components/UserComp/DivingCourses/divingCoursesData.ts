import { DivingCourseCategory } from "@/models/divingCourse";

export interface FilterTabOption {
  key: DivingCourseCategory;
  label: string;
}

export const DIVING_FILTER_TABS: FilterTabOption[] = [
  { key: "all", label: "All Courses" },
  { key: "first-time", label: "First-Time & Beginner" },
  { key: "core", label: "Core Certifications" },
  { key: "advanced", label: "Advanced & Rescue" },
  { key: "specialty", label: "Specialty & Pro" },
];
