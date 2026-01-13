export type HookCategory =
  | "formatting"
  | "testing"
  | "validation"
  | "notifications"
  | "logging"
  | "security"
  | "workflow"
  | "observability"
  | "other";

export interface Hook {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
  author: string;
}

export const categoryColors: Record<HookCategory, string> = {
  formatting: "bg-blue-600",
  testing: "bg-green-600",
  validation: "bg-yellow-600",
  notifications: "bg-purple-600",
  logging: "bg-orange-600",
  security: "bg-red-600",
  workflow: "bg-cyan-600",
  observability: "bg-pink-600",
  other: "bg-zinc-600",
};

export const categoryLabels: Record<HookCategory, string> = {
  formatting: "Formatting",
  testing: "Testing",
  validation: "Validation",
  notifications: "Notifications",
  logging: "Logging",
  security: "Security",
  workflow: "Workflow",
  observability: "Observability",
  other: "Other",
};
