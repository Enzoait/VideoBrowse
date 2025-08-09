"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLibraryStore } from "@/lib/store";
import { toast } from "sonner";
import Footer from "@/components/footer";

type AddResult = {
  id: string;
  title: string;
  channel: string;
  youtubeId: string;
  poster: string;
  duration: number;
  views: number;
  description?: string;
};

export default function AddVideoPage() {
  const [url, setUrl] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AddResult | null>(null);

  const router = useRouter();
  const addUserVideo = useLibraryStore((s) => s.addUserVideo);

  const onLookup = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/youtube", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to fetch metadata");
      }
      setResult(data as AddResult);
      toast.success("Video found!");
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const onSave = () => {
    if (!result) return;
    addUserVideo({
      id: `yt_${result.youtubeId}`,
      title: result.title,
      channel: result.channel,
      provider: "youtube",
      youtubeId: result.youtubeId,
      poster: result.poster,
      duration: result.duration,
      views: result.views,
      description: result.description,
    });
    setUrl("");
    setResult(null);
    router.push("/");
    toast.success("Video added to your library!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-3xl p-4 md:p-6 grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Add a YouTube video</CardTitle>
            <CardDescription>
              Paste a full YouTube link (watch, youtu.be, shorts, or embed).
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="yt-url">YouTube URL</Label>
              <Input
                id="yt-url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={onLookup} disabled={!url || loading}>
                {loading ? "Looking up..." : "Lookup"}
              </Button>
              {result && (
                <Button variant="secondary" onClick={onSave}>
                  Save to library
                </Button>
              )}
            </div>
            {error && (
              <div className="text-sm text-red-600 dark:text-red-500">
                {error}
              </div>
            )}

            {result && (
              <div className="mt-4 grid gap-3">
                <div className="text-sm font-medium">Preview</div>
                <div className="flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      result.poster ||
                      "/placeholder.svg?height=180&width=320&query=youtube%20thumbnail"
                    }
                    alt="Video thumbnail preview"
                    className="h-28 w-48 rounded-md object-cover"
                  />
                  <div className="min-w-0">
                    <div className="font-medium line-clamp-2">
                      {result.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {result.channel}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDuration(result.duration)} •{" "}
                      {Number(result.views).toLocaleString()} views
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
  return `${m}:${pad(s)}`;
}
