"use server";

import { signInSchema } from "./schemas";
import type { SignInResult, SignInValues } from "./types";

export async function signIn(values: SignInValues): Promise<SignInResult> {
  const parsed = signInSchema.safeParse(values);

  if (!parsed.success) {
    return { error: "Enter a valid email address and password." };
  }

  return { error: "Sign-in is not connected to a backend yet." };
}
