// What a failure is reported with, whatever was thrown: the message of an
// Error, or of anything that carries one (an Error made in another realm),
// a string as it is, a primitive spelled out, and any other object by its
// JSON, never "[object Object]". A message keeps its lines; a caller that
// wants one line takes the first, as gitReason and initFailureReason do.
export function describeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  if (error === null || typeof error !== 'object') return String(error);
  try {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string') return message;
    return JSON.stringify(error) ?? 'unknown error';
  } catch {
    return 'unknown error';
  }
}
