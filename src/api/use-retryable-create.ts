import { useRef } from "react"
import { createPendingKey } from "./pending-key"

export function useRetryableCreate<T, R>(create: (payload: T, key: string) => Promise<R>) {
  const pending = useRef(createPendingKey())
  return {
    run: async (payload: T) => {
      const key = pending.current.get(payload)
      const result = await create(payload, key)
      pending.current.clear(key)
      return result
    },
    reset: () => pending.current.clear(),
  }
}
