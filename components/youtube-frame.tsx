"use client"

type Props = {
  id: string
  title?: string
  params?: string
}

/**
 * A responsive YouTube iframe that fills its container.
 * Usage of iframe is recommended for external platforms like YouTube [^1].
 */
export default function YouTubeFrame({ id, title = "YouTube video player", params = "modestbranding=1&rel=0" }: Props) {
  const src = `https://www.youtube.com/embed/${id}?${params}`
  return (
    <iframe
      src={src}
      title={title}
      className="absolute inset-0 h-full w-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  )
}
