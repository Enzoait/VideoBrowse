"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Search, Plus } from "lucide-react"
import { useLibraryStore } from "@/lib/store"

import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import Header from "@/components/header"
import Footer from "@/components/footer"
import VideoCard from "@/components/video-card"

export default function Page() {
  const [query, setQuery] = useState("")
  const userVideos = useLibraryStore((s) => s.userVideos)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return userVideos
    return userVideos.filter((v) => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q))
  }, [query, userVideos])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl p-4 md:p-6">
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Browse videos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or channel..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-9"
                aria-label="Search videos"
              />
            </div>
          </CardContent>
        </Card>

        {filtered.length === 0 ? (
          <div className="text-center text-sm text-muted-foreground">
            No videos yet. Use the Add page to import from YouTube.
            <div className="mt-3">
              <Link
                href="/add"
                className="inline-flex items-center gap-2 rounded-md border bg-muted px-3 py-2 text-foreground hover:bg-muted/80"
              >
                <Plus className="h-4 w-4" /> Add a YouTube video
              </Link>
            </div>
          </div>
        ) : (
          <section aria-label="Video results" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((v) => (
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
