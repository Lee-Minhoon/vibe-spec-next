import type { z } from "zod";

import type { signInErrorCodeSchema, signInSchema } from "./schemas";

export type SignInValues = z.infer<typeof signInSchema>;

export type SignInErrorCode = z.infer<typeof signInErrorCodeSchema>;

export type SignInResult = { error?: SignInErrorCode };
