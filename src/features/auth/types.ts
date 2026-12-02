import type { z } from "zod";

import type { signInErrorCodes, signInSchema } from "./schemas";

export type SignInValues = z.infer<typeof signInSchema>;

export type SignInErrorCode = (typeof signInErrorCodes)[number];

export type SignInResult = { error?: SignInErrorCode };
