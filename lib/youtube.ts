export function parseYouTubeId(input: string): string | null {
  try {
    // Accept raw IDs too
    if (/^[a-zA-Z0-9_-]{11}$/.test(input)) return input
    const u = new URL(input)
    // youtu.be/VIDEOID
    if (u.hostname === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0]
      return id?.length === 11 ? id : null
    }
    // youtube.com/watch?v=VIDEOID
    if (u.searchParams.get("v")) {
      const id = u.searchParams.get("v")!
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
    }
    // youtube.com/shorts/VIDEOID or /embed/VIDEOID
    const parts = u.pathname.split("/").filter(Boolean)
    const candidates = new Set(["shorts", "embed", "v"])
    if (parts.length >= 2 && candidates.has(parts[0])) {
      const id = parts[1]
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
    }
    return null
  } catch {
    return null
  }
}

// Parse ISO 8601 duration like PT1H2M3S -> seconds
export function parseISODuration(iso: string): number {
  const re = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/
  const m = re.exec(iso)
  if (!m) return 0
  const h = Number.parseInt(m[1] || "0", 10)
  const min = Number.parseInt(m[2] || "0", 10)
  const s = Number.parseInt(m[3] || "0", 10)
  return h * 3600 + min * 60 + s
}
