"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import type { Video } from "@/lib/data"

type Reaction = "like" | "dislike"
type Playlist = {
  id: string
  name: string
  videoIds: string[]
}

type State = {
  reactions: Record<string, Reaction | null> // videoId -> reaction
  watchLater: string[] // videoIds
  playlists: Record<string, Playlist>
  recents: string[]
  userVideos: Video[]
}

type Actions = {
  toggleLike: (videoId: string) => void
  toggleDislike: (videoId: string) => void
  toggleWatchLater: (videoId: string) => void
  createPlaylist: (name: string) => string
  deletePlaylist: (playlistId: string) => void
  renamePlaylist: (playlistId: string, name: string) => void
  addToPlaylist: (playlistId: string, videoId: string) => void
  removeFromPlaylist: (playlistId: string, videoId: string) => void
  addRecent: (videoId: string) => void
  addUserVideo: (video: Video) => void
}

export const useLibraryStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      reactions: {},
      watchLater: [],
      playlists: {},
      recents: [],
      userVideos: [],

      toggleLike: (videoId) =>
        set((state) => {
          const cur = state.reactions[videoId]
          const next = cur === "like" ? null : "like"
          return {
            reactions: { ...state.reactions, [videoId]: next },
          }
        }),
      toggleDislike: (videoId) =>
        set((state) => {
          const cur = state.reactions[videoId]
          const next = cur === "dislike" ? null : "dislike"
          return {
            reactions: { ...state.reactions, [videoId]: next },
          }
        }),
      toggleWatchLater: (videoId) =>
        set((state) => {
          const has = state.watchLater.includes(videoId)
          return {
            watchLater: has ? state.watchLater.filter((id) => id !== videoId) : [videoId, ...state.watchLater],
          }
        }),
      createPlaylist: (name) => {
        const id =
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        set((state) => {
          const next: Playlist = { id, name, videoIds: [] }
          return { playlists: { ...state.playlists, [id]: next } }
        })
        return id
      },
      deletePlaylist: (playlistId) =>
        set((state) => {
          const next = { ...state.playlists }
          delete next[playlistId]
          return { playlists: next }
        }),
      renamePlaylist: (playlistId, name) =>
        set((state) => {
          const pl = state.playlists[playlistId]
          if (!pl) return {}
          return {
            playlists: {
              ...state.playlists,
              [playlistId]: { ...pl, name },
            },
          }
        }),
      addToPlaylist: (playlistId, videoId) =>
        set((state) => {
          const pl = state.playlists[playlistId]
          if (!pl) return {}
          if (pl.videoIds.includes(videoId)) return {}
          const updated: Playlist = {
            ...pl,
            videoIds: [videoId, ...pl.videoIds],
          }
          return {
            playlists: { ...state.playlists, [playlistId]: updated },
          }
        }),
      removeFromPlaylist: (playlistId, videoId) =>
        set((state) => {
          const pl = state.playlists[playlistId]
          if (!pl) return {}
          const updated: Playlist = {
            ...pl,
            videoIds: pl.videoIds.filter((id) => id !== videoId),
          }
          return {
            playlists: { ...state.playlists, [playlistId]: updated },
          }
        }),
      addRecent: (videoId) =>
        set((state) => {
          const next = [videoId, ...state.recents.filter((id) => id !== videoId)].slice(0, 50)
          return { recents: next }
        }),
      addUserVideo: (video) =>
        set((state) => {
          // prevent duplicates by id
          if (state.userVideos.some((v) => v.id === video.id)) return {}
          return { userVideos: [video, ...state.userVideos] }
        }),
    }),
    {
      name: "video-browse-library",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        reactions: s.reactions,
        watchLater: s.watchLater,
        playlists: s.playlists,
        recents: s.recents,
        userVideos: s.userVideos,
      }),
    },
  ),
)
