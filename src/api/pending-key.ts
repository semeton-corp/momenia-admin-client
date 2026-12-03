export function createPendingKey() {
  // shortcut: keys only survive while the form is mounted; persist them to support retries after reload.
  let pending: { body: string; key: string; started: number } | undefined
  return {
    get(payload: unknown) {
      const body = JSON.stringify(payload)
      if (!pending || pending.body !== body) pending = { body, key: crypto.randomUUID(), started: Date.now() }
      if (Date.now() - pending.started >= 30 * 60 * 1000) {
        throw new Error("The retry window has expired. Check whether the previous action succeeded before starting again.")
      }
      return pending.key
    },
    clear(key?: string) {
      if (!key || pending?.key === key) pending = undefined
    },
  }
}
