"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import Header from "@/components/header"
import { useLibraryStore } from "@/lib/store"
import VideoCard from "@/components/video-card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Pencil } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import Footer from "@/components/footer";

export default function PlaylistDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const playlist = useLibraryStore((s) => s.playlists[id])
  const rename = useLibraryStore((s) => s.renamePlaylist)
  const userVideos = useLibraryStore((s) => s.userVideos)

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(playlist?.name ?? "")

  if (!playlist) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto w-full max-w-5xl p-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="text-sm text-muted-foreground">Playlist not found.</div>
          </div>
        </main>
      </div>
    )
  }

  const vids = userVideos.filter((v) => playlist.videoIds.includes(v.id))

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl p-4 md:p-6 grid gap-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
        </div>
        <div className="flex items-center gap-3">
          {editing ? (
            <>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="Playlist name"
                className="max-w-sm"
              />
              <Button
                size="sm"
                onClick={() => {
                  const trimmed = name.trim()
                  if (!trimmed) return
                  rename(playlist.id, trimmed)
                  setEditing(false)
                }}
              >
                Save
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setName(playlist.name)
                  setEditing(false)
                }}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <h1 className="text-xl font-semibold">{playlist.name}</h1>
              <Button variant="ghost" size="icon" aria-label="Rename playlist" onClick={() => setEditing(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>

        {vids.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            This playlist is empty. Go to the{" "}
            <Link className="underline" href="/add">
              Add page
            </Link>{" "}
            and add videos to it.
          </div>
        ) : (
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {vids.map((v) => (
              <Link key={v.id} href={`/video/${v.id}`} className="group">
                <VideoCard video={v} />
              </Link>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
