"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useLibraryStore } from "@/lib/store";
import YouTubeFrame from "@/components/youtube-frame";
import Footer from "@/components/footer";

import Header from "@/components/header";
import LikeDislike from "@/components/like-dislike";
import WatchLaterButton from "@/components/watch-later-button";
import PlaylistDialog from "@/components/playlist-dialog";

export default function VideoPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const userVideos = useLibraryStore((s) => s.userVideos);
  const video = useMemo(
    () => userVideos.find((v) => v.id === id),
    [userVideos, id]
  );
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const addRecent = useLibraryStore((s) => s.addRecent);

  if (!video) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto w-full max-w-5xl p-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="text-sm text-muted-foreground">
              Video not found.
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-6xl p-4 md:p-6 grid gap-6">
        <section className="grid gap-4">
          {/* Full-width responsive YouTube embed */}
          <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-black">
            <YouTubeFrame id={video.youtubeId} title={video.title} />
          </div>

          <div className="grid gap-1">
            <h1 className="text-xl md:text-2xl font-semibold">{video.title}</h1>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="secondary" className="rounded-full">
                {video.channel}
              </Badge>
              <span aria-hidden="true">•</span>
              <span className="">{video.views.toLocaleString()} views</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LikeDislike videoId={video.id} />
            <WatchLaterButton videoId={video.id} />
            <PlaylistDialog
              videoId={video.id}
              open={playlistOpen}
              onOpenChange={setPlaylistOpen}
            />
          </div>
          {video.description ? (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p>{video.description}</p>
            </div>
          ) : null}
        </section>

        <section aria-label="Up next" className="grid gap-3">
          <h2 className="text-lg font-medium">Up next</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {userVideos
              .filter((v) => v.id !== video.id)
              .slice(0, 6)
              .map((v) => (
                <div
                  key={v.id}
                  className="flex gap-3 items-start"
                  role="listitem"
                >
                  <a
                    href={`/video/${v.id}`}
                    className="block w-44 shrink-0 overflow-hidden rounded-lg"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        v.poster ||
                        "/placeholder.svg?height=96&width=176&query=youtube%20thumbnail"
                      }
                      alt={`${v.title} thumbnail`}
                      className="w-44 h-24 object-cover transition-transform group-hover:scale-[1.02]"
                    />
                  </a>
                  <div className="min-w-0">
                    <a
                      href={`/video/${v.id}`}
                      className="font-medium line-clamp-2 hover:underline"
                    >
                      {v.title}
                    </a>
                    <div className="text-xs text-muted-foreground">
                      {v.channel}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
