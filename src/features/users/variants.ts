import type { UserStatus } from "./types";

export const statusVariants = {
  active: "secondary",
  invited: "outline",
  suspended: "destructive",
} as const satisfies Record<UserStatus, string>;
