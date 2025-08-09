export type Video = {
  id: string
  title: string
  channel: string
  provider: "direct" | "youtube"
  src?: string // only for direct videos (mp4)
  youtubeId?: string // only for youtube videos
  poster: string
  duration: number
  views: number
  description?: string
}

// No built-in sample videos. Users add their own via YouTube.
export const videos: Video[] = []
