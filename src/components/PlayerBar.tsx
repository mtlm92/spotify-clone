import type { Track } from '../data/mock'
import { PrevIcon, NextIcon, PlayIcon, PauseIcon, HeartIcon, VolumeIcon } from './icons'

interface Props {
  track: Track | null
  isPlaying: boolean
  onTogglePlay: () => void
}

export function PlayerBar({ track, isPlaying, onTogglePlay }: Props) {
  const progress = isPlaying ? 34 : 0

  return (
    <footer className="flex h-[88px] items-center justify-between px-4">
      {/* now playing */}
      <div className="flex w-[30%] min-w-0 items-center gap-3">
        {track ? (
          <>
            <span className="grid h-14 w-14 flex-shrink-0 place-items-center rounded bg-white/10 text-2xl">
              {track.cover}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{track.title}</p>
              <p className="truncate text-xs text-white/60">{track.artist}</p>
            </div>
            <button className="ml-2 text-white/60 transition hover:text-white">
              <HeartIcon className="h-4 w-4" />
            </button>
          </>
        ) : (
          <span className="text-sm text-white/40">Select a song</span>
        )}
      </div>

      {/* controls */}
      <div className="flex w-[40%] flex-col items-center gap-2">
        <div className="flex items-center gap-5">
          <button className="text-white/70 transition hover:text-white">
            <PrevIcon className="h-5 w-5" />
          </button>
          <button
            onClick={onTogglePlay}
            className="grid h-8 w-8 place-items-center rounded-full bg-white text-black transition hover:scale-105"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
          </button>
          <button className="text-white/70 transition hover:text-white">
            <NextIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="flex w-full items-center gap-2 text-[11px] text-white/50">
          <span>1:24</span>
          <div className="group relative h-1 flex-1 rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white/80 transition-colors group-hover:bg-spotify-green"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span>{track?.duration ?? '--:--'}</span>
        </div>
      </div>

      {/* volume */}
      <div className="flex w-[30%] items-center justify-end gap-2">
        <VolumeIcon className="h-5 w-5 text-white/70" />
        <div className="group h-1 w-28 rounded-full bg-white/20">
          <div className="h-full w-[70%] rounded-full bg-white/80 transition-colors group-hover:bg-spotify-green" />
        </div>
      </div>
    </footer>
  )
}
