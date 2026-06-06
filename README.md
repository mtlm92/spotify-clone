# Spotify Clone

A pixel-faithful recreation of the Spotify web player UI. Not affiliated with Spotify — built as a frontend showcase for complex layouts, state management, and attention to visual detail.

## Features

- **Three-column layout** — sidebar, main scroll area, and a fixed player bar
- **Sidebar** with nav + scrollable "Your Library" of playlists
- **Main view** — greeting, quick-pick cards, "Made for you" grid, and a track table with hover states
- **Working player bar** — click play/pause, the now-playing track updates (title, album art, progress bar, equalizer styling)
- Hover-reveal play buttons on cards, custom scrollbars, exact Spotify color tokens

## Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- Mock data (no external API — fully self-contained)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 — click any track's play button to load it in the player bar.

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── components/
│   ├── Sidebar.tsx      # nav + library playlist list
│   ├── MainContent.tsx  # greeting, playlist cards, track table
│   ├── PlayerBar.tsx    # now-playing + transport controls
│   └── icons.tsx        # inline SVG icon set
├── data/mock.ts         # playlists + tracks
└── App.tsx              # layout shell + play-state
```

## Note

This is a UI clone for educational/portfolio purposes. It uses emoji as cover-art placeholders and mock track data. Spotify is a trademark of Spotify AB.

## License

MIT
