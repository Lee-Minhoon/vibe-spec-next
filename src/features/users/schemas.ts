import { z } from "zod";

export const userRoles = ["admin", "member", "viewer"] as const;

export const userStatuses = ["active", "invited", "suspended"] as const;

export const userSortFields = [
  "name",
  "email",
  "role",
  "status",
  "joinedAt",
] as const;

export const sortOrders = ["asc", "desc"] as const;

export const userRoleSchema = z.enum(userRoles);

export const userStatusSchema = z.enum(userStatuses);

export const userSortFieldSchema = z.enum(userSortFields);

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  role: userRoleSchema,
  status: userStatusSchema,
  joinedAt: z.iso.date(),
});

export const userUpdateErrorCodes = ["nameRequired"] as const;

export const userUpdateErrorCodeSchema = z.enum(userUpdateErrorCodes);

export const userUpdateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "nameRequired" satisfies (typeof userUpdateErrorCodes)[number]),
  role: userRoleSchema,
  status: userStatusSchema,
});

export const userListSchema = z.object({
  items: z.array(userSchema),
  total: z.number().int().min(0),
});
