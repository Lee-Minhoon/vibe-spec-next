import { z } from "zod";

export const userRoleSchema = z.enum(["admin", "member", "viewer"]);

export const userStatusSchema = z.enum(["active", "invited", "suspended"]);

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  role: userRoleSchema,
  status: userStatusSchema,
});

export const usersSchema = z.array(userSchema);
