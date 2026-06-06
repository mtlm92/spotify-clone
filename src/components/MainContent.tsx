import { useState } from 'react'
import { featuredPlaylists, tracks } from '../data/mock'
import { SearchIcon, PlayIcon, PauseIcon } from './icons'

function PlaylistCard({
  title,
  description,
  cover,
  coverColor,
}: {
  title: string
  description: string
  cover: string
  coverColor: string
}) {
  return (
    <div className="group relative w-[180px] cursor-pointer rounded-md bg-card p-4 transition hover:bg-card-hover">
      <div className="relative mb-4">
        <span className={`grid aspect-square w-full place-items-center rounded-md bg-gradient-to-br ${coverColor} text-4xl shadow-lg`}>
          {cover}
        </span>
        <button className="absolute bottom-2 right-2 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-spotify-green opacity-0 shadow-xl transition-all duration-200 hover:bg-spotify-green-hover group-hover:translate-y-0 group-hover:opacity-100">
          <PlayIcon className="ml-0.5 h-6 w-6 text-black" />
        </button>
      </div>
      <h3 className="truncate text-sm font-bold text-white">{title}</h3>
      <p className="mt-1 line-clamp-2 text-xs text-white/60">{description}</p>
    </div>
  )
}

export function MainContent({
  playingId,
  onTogglePlay,
}: {
  playingId: string | null
  onTogglePlay: (id: string) => void
}) {
  const [query, setQuery] = useState('')

  return (
    <main className="scroll-area m-2 flex-1 overflow-y-auto rounded-lg bg-gradient-to-b from-neutral-800 to-bg">
      {/* top bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between bg-gradient-to-b from-neutral-900/90 to-transparent px-6 py-4 backdrop-blur-md">
        <div className="flex gap-2 text-sm">
          <button className="rounded-full bg-black/40 px-4 py-1 text-white/70">‹</button>
          <button className="rounded-full bg-black/40 px-4 py-1 text-white/70">›</button>
        </div>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to play?"
            className="w-72 rounded-full border border-white/10 bg-white/10 py-2 pl-9 pr-4 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
          />
        </div>
      </div>

      <div className="px-6 pb-6">
        {/* greeting */}
        <h1 className="mb-5 mt-2 text-3xl font-bold text-white">Good evening</h1>

        {/* quick picks */}
        <div className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlaylists.slice(0, 6).map((pl) => (
            <div
              key={pl.id}
              className="group flex cursor-pointer items-center gap-4 overflow-hidden rounded-md bg-white/10 pr-3 transition hover:bg-white/20"
            >
              <span className={`grid h-16 w-16 flex-shrink-0 place-items-center rounded-md bg-gradient-to-br ${pl.coverColor} text-2xl`}>
                {pl.cover}
              </span>
              <span className="truncate text-sm font-bold text-white">{pl.title}</span>
              <button className="ml-auto grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-spotify-green opacity-0 transition hover:bg-spotify-green-hover group-hover:opacity-100">
                <PlayIcon className="ml-0.5 h-5 w-5 text-black" />
              </button>
            </div>
          ))}
        </div>

        {/* made for you */}
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-white hover:underline">Made for you</h2>
          <a href="#" className="text-xs font-bold uppercase tracking-wider text-white/60 hover:underline">Show all</a>
        </div>
        <div className="mb-10 flex flex-wrap gap-4">
          {featuredPlaylists.map((pl) => (
            <PlaylistCard
              key={pl.id}
              title={pl.title}
              description={pl.description}
              cover={pl.cover}
              coverColor={pl.coverColor}
            />
          ))}
        </div>

        {/* popular tracks table */}
        <h2 className="mb-4 text-2xl font-bold text-white">Popular tracks</h2>
        <div className="mb-2 grid grid-cols-[16px_4fr_3fr_minmax(80px,1fr)] items-center gap-4 border-b border-white/10 px-4 pb-2 text-xs uppercase tracking-wider text-white/40">
          <span>#</span>
          <span>Title</span>
          <span className="hidden sm:block">Album</span>
          <span className="justify-self-end">Time</span>
        </div>
        {tracks.map((t, i) => (
          <button
            key={t.id}
            onDoubleClick={() => onTogglePlay(t.id)}
            className="group grid w-full grid-cols-[16px_4fr_3fr_minmax(80px,1fr)] items-center gap-4 rounded-md px-4 py-2 text-left transition hover:bg-white/10"
          >
            <span className="text-sm text-white/50">
              <span className="group-hover:hidden">{i + 1}</span>
              <span className="hidden group-hover:block">
                {playingId === t.id ? <PauseIcon className="h-3.5 w-3.5 text-white" /> : <PlayIcon className="h-3.5 w-3.5 text-white" />}
              </span>
            </span>
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded bg-white/10 text-lg">
                {t.cover}
              </span>
              <div className="min-w-0">
                <p className={`truncate text-sm font-medium ${playingId === t.id ? 'text-spotify-green' : 'text-white'}`}>
                  {t.title}
                </p>
                <p className="truncate text-xs text-white/60">{t.artist}</p>
              </div>
            </div>
            <span className="hidden truncate text-sm text-white/60 sm:block">{t.album}</span>
            <span className="justify-self-end text-sm text-white/50">{t.duration}</span>
          </button>
        ))}
      </div>
    </main>
  )
}
