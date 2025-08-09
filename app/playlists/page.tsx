"use client"

import Link from "next/link"
import { useState } from "react"
import Header from "@/components/header"
import { useLibraryStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash } from "lucide-react"
import { toast } from "sonner"
import Footer from "@/components/footer";

export default function PlaylistsPage() {
  const playlists = useLibraryStore((s) => s.playlists)
  const createPlaylist = useLibraryStore((s) => s.createPlaylist)
  const deletePlaylist = useLibraryStore((s) => s.deletePlaylist)
  const [name, setName] = useState("")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-5xl p-4 md:p-6 grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Create a playlist</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Input
              placeholder="Playlist name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="New playlist name"
            />
            <Button
              onClick={() => {
                const trimmed = name.trim()
                if (!trimmed) return
                try {
                  createPlaylist(trimmed)
                  toast.success(`Playlist "${trimmed}" created!`)
                } catch (error) {
                  toast.error("Failed to create playlist. Please try again.")
                }
                setName("")
              }}
            >
              <Plus className="h-4 w-4" />
              Create
            </Button>
          </CardContent>
        </Card>
        <section className="grid gap-4">
          <h2 className="text-lg font-medium">Your playlists</h2>
          {Object.values(playlists).length === 0 ? (
            <div className="text-sm text-muted-foreground">No playlists yet. Create your first playlist above.</div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {Object.values(playlists).map((pl) => (
                <li key={pl.id}>
                  <Card className="h-full">
                    <CardContent className="flex items-center justify-between gap-3 p-4">
                      <div>
                        <Link href={`/playlists/${pl.id}`} className="font-medium hover:underline">
                          {pl.name}
                        </Link>
                        <div className="text-xs text-muted-foreground">
                          {pl.videoIds.length} {pl.videoIds.length === 1 ? "video" : "videos"}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete playlist ${pl.name}`}
                        onClick={() => {
                          try {
                            deletePlaylist(pl.id)
                            toast.info(`Playlist "${pl.name}" deleted!`)
                          } catch (error) {
                            toast.error("Failed to delete playlist. Please try again.")
                          }
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
