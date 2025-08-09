import { NextResponse } from "next/server"
import { parseYouTubeId, parseISODuration } from "@/lib/youtube"

export async function POST(req: Request) {
  try {
    const { url, key } = (await req.json()) as { url?: string; key?: string }
    if (!url) {
      return NextResponse.json({ error: "Missing 'url' in body" }, { status: 400 })
    }
    const id = parseYouTubeId(url)
    if (!id) {
      return NextResponse.json({ error: "Unable to extract YouTube video ID from URL" }, { status: 400 })
    }

    const apiKey = process.env.YOUTUBE_API_KEY || key
    if (!apiKey) {
      return NextResponse.json(
        { error: "API key not configured. Set YOUTUBE_API_KEY or provide 'key' in body." },
        { status: 400 },
      )
    }

    const params = new URLSearchParams({
      part: "snippet,contentDetails,statistics",
      id,
      key: apiKey,
    })
    const ytRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params.toString()}`)
    if (!ytRes.ok) {
      const text = await ytRes.text()
      return NextResponse.json({ error: `YouTube API error: ${text}` }, { status: ytRes.status })
    }
    const data = await ytRes.json()
    const item = data?.items?.[0]
    if (!item) {
      return NextResponse.json({ error: "Video not found or unavailable" }, { status: 404 })
    }

    const snippet = item.snippet
    const details = item.contentDetails
    const stats = item.statistics

    const thumbs = snippet?.thumbnails || {}
    const poster =
      thumbs.maxres?.url ||
      thumbs.standard?.url ||
      thumbs.high?.url ||
      thumbs.medium?.url ||
      thumbs.default?.url ||
      "/youtube-thumbnail.png"

    const duration = parseISODuration(details?.duration || "PT0S")
    const views = Number(stats?.viewCount || 0)

    return NextResponse.json({
      id,
      title: snippet?.title || "Untitled",
      channel: snippet?.channelTitle || "YouTube",
      youtubeId: id,
      poster,
      duration,
      views,
      description: snippet?.description || "",
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Unexpected server error" }, { status: 500 })
  }
}
