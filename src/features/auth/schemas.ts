import { z } from "zod";

export const signInErrorCodes = [
  "emailInvalid",
  "passwordRequired",
  "invalidInput",
  "notConnected",
  "unknown",
] as const;

type SignInErrorCode = (typeof signInErrorCodes)[number];

export const signInErrorCodeSchema = z.enum(signInErrorCodes);

export const signInSchema = z.object({
  email: z.email("emailInvalid" satisfies SignInErrorCode),
  password: z.string().min(1, "passwordRequired" satisfies SignInErrorCode),
});
