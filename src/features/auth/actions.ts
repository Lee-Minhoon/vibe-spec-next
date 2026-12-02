"use server";

import { signInSchema } from "./schemas";
import type { SignInResult, SignInValues } from "./types";

export async function signIn(values: SignInValues): Promise<SignInResult> {
  const parsed = signInSchema.safeParse(values);

  if (!parsed.success) {
    return { error: "invalidInput" };
  }

  return { error: "notConnected" };
}
