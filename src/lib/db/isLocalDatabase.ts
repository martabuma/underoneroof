const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])

export function isLocalDatabase(connectionString: string | undefined): boolean {
  if (!connectionString) return false
  try {
    return LOCAL_HOSTS.has(new URL(connectionString).hostname)
  } catch {
    return false
  }
}
