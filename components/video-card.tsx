"use client"

import { Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Video } from "@/lib/data"
import WatchLaterButton from "@/components/watch-later-button"

export default function VideoCard({
  video,
  className = "",
}: {
  video: Video
  className?: string
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="relative overflow-hidden rounded-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.poster || "/placeholder.svg?height=180&width=320&query=youtube%20thumbnail"}
          alt={`${video.title} thumbnail`}
          className="aspect-video h-auto w-full object-cover transition-transform group-hover:scale-[1.02]"
        />
        <div className="absolute right-2 top-2">
          <WatchLaterButton videoId={video.id} size="icon" variant="secondary" />
        </div>
        <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDuration(video.duration)}
          </span>
        </div>
      </div>
      <div className="min-w-0">
        <div className="line-clamp-2 font-medium">{video.title}</div>
        <div className="text-xs text-muted-foreground">{video.channel}</div>
        <div className="text-xs text-muted-foreground">{video.views.toLocaleString()} views</div>
      </div>
    </div>
  )
}

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`)
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`
  return `${m}:${pad(s)}`
}
