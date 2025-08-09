"use client"

import Link from "next/link"
import { Film, Library, Clock, Plus } from "lucide-react"
import ThemeToggle from "@/components/theme-toggle"

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Film className="h-5 w-5 text-primary" />
          <span className="hidden sm:inline">VideoBrowse</span>
        </Link>
        <nav aria-label="Primary" className="ml-auto flex items-center gap-2 text-sm">
          <Link href="/add" className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted">
            <div className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add</span>
            </div>
          </Link>
          <Link
            href="/watch-later"
            className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="hidden sm:inline">Watch Later</span>
            </div>
          </Link>
          <Link
            href="/playlists"
            className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <div className="flex items-center gap-2">
              <Library className="h-4 w-4" />
              <span className="hidden sm:inline">Playlists</span>
            </div>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
