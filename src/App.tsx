import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { MainContent } from './components/MainContent'
import { PlayerBar } from './components/PlayerBar'
import { tracks } from './data/mock'

function App() {
  const [playingId, setPlayingId] = useState<string | null>(null)

  const handleTogglePlay = (id?: string) => {
    if (id && id !== playingId) {
      setPlayingId(id)
      return
    }
    setPlayingId((current) => (current ? null : id ?? tracks[0].id))
  }

  const currentTrack = tracks.find((t) => t.id === playingId) ?? null
  const isPlaying = playingId !== null

  return (
    <div className="flex h-screen flex-col bg-black p-2">
      {/* top: sidebar + main */}
      <div className="flex min-h-0 flex-1 gap-0">
        <Sidebar />
        <MainContent playingId={playingId} onTogglePlay={handleTogglePlay} />
      </div>
      {/* bottom: player bar */}
      <div className="m-2 mt-0 rounded-lg bg-elevated">
        <PlayerBar
          track={currentTrack}
          isPlaying={isPlaying}
          onTogglePlay={() => handleTogglePlay(playingId ?? tracks[0].id)}
        />
      </div>
    </div>
  )
}

export default App
