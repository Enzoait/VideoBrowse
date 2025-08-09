"use client"

import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"
import { useLibraryStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export default function WatchLaterButton({
  videoId,
  size = "default",
  variant = "secondary",
}: {
  videoId: string
  size?: "default" | "icon" | "sm" | "lg"
  variant?: "default" | "secondary" | "ghost" | "outline"
}) {
  const watchLater = useLibraryStore((s) => s.watchLater)
  const toggleWatchLater = useLibraryStore((s) => s.toggleWatchLater)
  const saved = watchLater.includes(videoId)

  return (
    <Button
      size={size === "icon" ? "icon" : size}
      variant={variant}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleWatchLater(videoId)
      }}
      aria-pressed={saved}
      aria-label={saved ? "Remove from Watch Later" : "Save to Watch Later"}
      className={cn(saved ? "bg-amber-500 text-white hover:bg-amber-500/90" : "")}
      title={saved ? "Remove from Watch Later" : "Save to Watch Later"}
    >
      <Clock className={cn("h-4 w-4", size === "icon" ? "" : "mr-2")} />
      {size === "icon" ? <span className="sr-only">Watch Later</span> : "Watch Later"}
    </Button>
  )
}
