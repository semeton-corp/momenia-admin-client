export async function fetchWithRetry<T>(request: () => Promise<T>, signal?: AbortSignal | null): Promise<T> {
  try {
    return await request()
  } catch (error) {
    if (!(error instanceof TypeError) || signal?.aborted) throw error
    return request()
  }
}
