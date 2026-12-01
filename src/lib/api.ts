import type { z } from "zod";

type ApiErrorOptions = {
  status?: number;
  retryable: boolean;
  cause?: unknown;
};

export class ApiError extends Error {
  readonly status: number | undefined;
  readonly retryable: boolean;

  constructor(message: string, { status, retryable, cause }: ApiErrorOptions) {
    super(message, { cause });
    this.name = "ApiError";
    this.status = status;
    this.retryable = retryable;
  }
}

export async function fetchJson<TSchema extends z.ZodType>(
  input: string,
  schema: TSchema,
  init?: RequestInit,
): Promise<z.infer<TSchema>> {
  const response = await fetch(input, init);
  const { status } = response;

  if (!response.ok) {
    throw new ApiError(`The request failed with status ${status}.`, {
      status,
      retryable: status >= 500,
    });
  }

  const body: unknown = await response.json().catch((cause: unknown) => {
    throw new ApiError("The server returned an unreadable response.", {
      status,
      retryable: false,
      cause,
    });
  });

  const result = schema.safeParse(body);

  if (!result.success) {
    throw new ApiError("The server returned an unexpected response.", {
      status,
      retryable: false,
      cause: result.error,
    });
  }

  return result.data;
}
