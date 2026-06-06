export interface Playlist {
  id: string
  title: string
  description: string
  cover: string
  coverColor: string
}

export interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: string
  cover: string
}

export const sidebarPlaylists: Playlist[] = [
  { id: 'p1', title: 'Liked Songs', description: 'Playlist · 247 songs', cover: '♥', coverColor: 'from-indigo-500 to-purple-600' },
  { id: 'p2', title: 'Discover Weekly', description: 'Playlist · Spotify', cover: '🎵', coverColor: 'from-green-600 to-teal-700' },
  { id: 'p3', title: 'Release Radar', description: 'Playlist · Spotify', cover: '📡', coverColor: 'from-orange-500 to-red-600' },
  { id: 'p4', title: 'Daily Mix 1', description: 'Playlist · Spotify', cover: '🎧', coverColor: 'from-pink-500 to-rose-600' },
  { id: 'p5', title: 'Chill Hits', description: 'Playlist · Spotify', cover: '❄️', coverColor: 'from-sky-500 to-blue-700' },
  { id: 'p6', title: 'RapCaviar', description: 'Playlist · Spotify', cover: '🔥', coverColor: 'from-yellow-500 to-orange-700' },
]

export const featuredPlaylists: Playlist[] = [
  { id: 'f1', title: 'Today\'s Top Hits', description: 'The biggest songs of the moment.', cover: '🏆', coverColor: 'from-rose-600 to-pink-700' },
  { id: 'f2', title: 'RapCaviar', description: 'New music from Drake, Travis Scott, Post Malone.', cover: '🔥', coverColor: 'from-orange-600 to-red-800' },
  { id: 'f3', title: 'Pop Rising', description: 'The pop stars of tomorrow, today.', cover: '✨', coverColor: 'from-fuchsia-500 to-purple-700' },
  { id: 'f4', title: 'Rock Classics', description: 'The legends of rock & roll.', cover: '🎸', coverColor: 'from-red-700 to-stone-800' },
  { id: 'f5', title: 'Lo-Fi Beats', description: 'Beats to relax, study, and focus.', cover: '📚', coverColor: 'from-amber-600 to-yellow-800' },
  { id: 'f6', title: 'All Out 2010s', description: 'The biggest songs of the 2010s.', cover: '💫', coverColor: 'from-cyan-600 to-blue-800' },
]

export const tracks: Track[] = [
  { id: 't1', title: 'Midnight City', artist: 'M83', album: 'Hurry Up, We\'re Dreaming', duration: '4:03', cover: '🌃' },
  { id: 't2', title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', cover: '🩸' },
  { id: 't3', title: 'As It Was', artist: 'Harry Styles', album: 'Harry\'s House', duration: '2:47', cover: '🏠' },
  { id: 't4', title: 'Bad Habits', artist: 'Ed Sheeran', album: '=', duration: '3:50', cover: '⚡' },
  { id: 't5', title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', cover: '🪩' },
  { id: 't6', title: 'Heat Waves', artist: 'Glass Animals', album: 'Dreamland', duration: '3:58', cover: '🌊' },
]
