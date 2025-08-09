"use client"

import { ThumbsDown, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLibraryStore } from "@/lib/store"

export default function LikeDislike({
  videoId,
}: {
  videoId: string
}) {
  const status = useLibraryStore((s) => s.reactions[videoId] ?? null)
  const toggleLike = useLibraryStore((s) => s.toggleLike)
  const toggleDislike = useLibraryStore((s) => s.toggleDislike)

  return (
    <div className="inline-flex items-center gap-2">
      <Button
        variant={status === "like" ? "default" : "secondary"}
        onClick={() => toggleLike(videoId)}
        aria-pressed={status === "like"}
        aria-label={status === "like" ? "Unlike video" : "Like video"}
      >
        <ThumbsUp className="h-4 w-4 mr-2" />
        Like
      </Button>
      <Button
        variant={status === "dislike" ? "default" : "secondary"}
        onClick={() => toggleDislike(videoId)}
        aria-pressed={status === "dislike"}
        aria-label={status === "dislike" ? "Remove dislike" : "Dislike video"}
      >
        <ThumbsDown className="h-4 w-4 mr-2" />
        Dislike
      </Button>
    </div>
  )
}
