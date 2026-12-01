import type { z } from "zod";

import type { signInSchema } from "./schemas";

export type SignInValues = z.infer<typeof signInSchema>;

export type SignInResult = { error?: string };
