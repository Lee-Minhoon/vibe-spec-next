export function resolveErrorCode<TCode extends string>(
  codes: readonly TCode[],
  message: string | undefined,
  fallback: NoInfer<TCode>,
): TCode {
  return codes.find((code) => code === message) ?? fallback;
}
