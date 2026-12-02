import type { inferParserType } from "nuqs/server";
import type { z } from "zod";

import type {
  userListSchema,
  userRoleSchema,
  userSchema,
  userStatusSchema,
  userUpdateSchema,
} from "./schemas";
import type { userListSearchParams } from "./search-params";

export type UserRole = z.infer<typeof userRoleSchema>;

export type UserStatus = z.infer<typeof userStatusSchema>;

export type User = z.infer<typeof userSchema>;

export type UserList = z.infer<typeof userListSchema>;

export type UserListParams = inferParserType<typeof userListSearchParams>;

export type UserUpdateValues = z.infer<typeof userUpdateSchema>;
