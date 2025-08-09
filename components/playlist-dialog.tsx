"use client"

import { useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { useLibraryStore } from "@/lib/store"
import { toast } from "sonner"

export default function PlaylistDialog({
  videoId,
  open,
  onOpenChange,
}: {
  videoId: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const playlists = useLibraryStore((s) => s.playlists)
  const createPlaylist = useLibraryStore((s) => s.createPlaylist)
  const addTo = useLibraryStore((s) => s.addToPlaylist)
  const removeFrom = useLibraryStore((s) => s.removeFromPlaylist)

  const [name, setName] = useState("")
  const [internalOpen, setInternalOpen] = useState(false)

  const controlled = typeof open === "boolean"
  const isOpen = controlled ? open : internalOpen
  const setOpen = (v: boolean) => {
    if (controlled && onOpenChange) onOpenChange(v)
    else setInternalOpen(v)
  }

  const membership = useMemo(() => {
    const set = new Set<string>()
    Object.values(playlists).forEach((pl) => {
      if (pl.videoIds.includes(videoId)) set.add(pl.id)
    })
    return set
  }, [playlists, videoId])

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">
          <Plus className="h-4 w-4 " />
          Save to playlist
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Save to...</DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 py-1">
          {Object.values(playlists).length === 0 ? (
            <div className="text-sm text-muted-foreground">You have no playlists yet.</div>
          ) : (
            <ul className="grid gap-2">
              {Object.values(playlists).map((pl) => {
                const checked = membership.has(pl.id)
                return (
                  <li key={pl.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`pl-${pl.id}`}
                      checked={checked}
                      onCheckedChange={(v) => {
                        if (v) try {
                          addTo(pl.id, videoId)
                          toast.success(`Video added to playlist "${pl.name}"`)
                        } catch (error) {
                          toast.error("Failed to add video to playlist. Please try again.")
                        }
                        else try {
                          removeFrom(pl.id, videoId)
                          toast.info(`Video removed from playlist "${pl.name}"`)
                        } catch (error) {
                          toast.error("Failed to remove video from playlist. Please try again.")
                        }
                      }}
                    />
                    <label
                      htmlFor={`pl-${pl.id}`}
                      className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {pl.name}
                    </label>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="grid gap-2">
          <div className="text-sm font-medium">Create new playlist</div>
          <div className="flex items-center gap-2">
            <Input placeholder="Playlist name" value={name} onChange={(e) => setName(e.target.value)} />
            <Button
              onClick={() => {
                const trimmed = name.trim()
                if (!trimmed) return
                try {
                  const id = createPlaylist(trimmed)
                  addTo(id, videoId)
                  setName("")
                  toast.success(`Playlist "${trimmed}" created and video added!`)
                } catch (error) {
                  toast.error("Failed to create playlist. Please try again.")
                }
              }}
            >
              Create
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
