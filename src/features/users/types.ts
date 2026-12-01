import type { z } from "zod";

import type { userRoleSchema, userSchema, userStatusSchema } from "./schemas";

export type UserRole = z.infer<typeof userRoleSchema>;

export type UserStatus = z.infer<typeof userStatusSchema>;

export type User = z.infer<typeof userSchema>;
