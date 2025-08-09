"use client"

import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useLibraryStore } from "@/lib/store"
import VideoCard from "@/components/video-card"

export default function WatchLaterPage() {
  const watchLater = useLibraryStore((s) => s.watchLater)
  const userVideos = useLibraryStore((s) => s.userVideos)
  const list = userVideos.filter((v) => watchLater.includes(v.id))

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl p-4 md:p-6 grid gap-6">
        <div className="flex items-baseline justify-between">
          <h1 className="text-xl font-semibold">Watch Later</h1>
          <div className="text-sm text-muted-foreground">
            {list.length} {list.length === 1 ? "video" : "videos"}
          </div>
        </div>
        {list.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            Nothing saved. Go to the{" "}
            <Link href="/" className="underline">
              home page
            </Link>{" "}
            or{" "}
            <Link href="/add" className="underline">
              add a video
            </Link>{" "}
            to your library.
          </div>
        ) : (
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((v) => (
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
