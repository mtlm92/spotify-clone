import { HomeIcon, SearchIcon, LibraryIcon, HeartIcon } from './icons'
import { sidebarPlaylists } from '../data/mock'

export function Sidebar() {
  return (
    <aside className="flex w-64 flex-shrink-0 flex-col gap-2 p-2">
      {/* nav block */}
      <nav className="rounded-lg bg-card p-2">
        <ul className="flex flex-col gap-1">
          <li>
            <a href="#" className="flex items-center gap-4 rounded-md bg-white/10 px-3 py-2.5 text-sm font-semibold text-white">
              <HomeIcon className="h-6 w-6" />
              Home
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-4 rounded-md px-3 py-2.5 text-sm font-semibold text-white/70 transition hover:text-white">
              <SearchIcon className="h-6 w-6" />
              Search
            </a>
          </li>
        </ul>
      </nav>

      {/* library block */}
      <div className="flex min-h-0 flex-1 flex-col rounded-lg bg-card">
        <div className="flex items-center justify-between px-4 pt-4">
          <button className="flex items-center gap-3 text-sm font-semibold text-white/70 transition hover:text-white">
            <LibraryIcon className="h-6 w-6" />
            Your Library
          </button>
          <span className="text-xl text-white/50">+</span>
        </div>

        <div className="scroll-area mt-2 flex-1 overflow-y-auto px-2 pb-2">
          <a
            href="#"
            className="flex items-center gap-3 rounded-md px-2 py-2 transition hover:bg-white/5"
          >
            <span className="grid h-12 w-12 place-items-center rounded-md bg-gradient-to-br from-indigo-500 to-purple-700 text-lg">
              <HeartIcon className="h-5 w-5" filled />
            </span>
            <div>
              <p className="text-sm font-medium text-white">Liked Songs</p>
              <p className="text-xs text-white/50">Playlist · 247 songs</p>
            </div>
          </a>

          {sidebarPlaylists.slice(1).map((pl) => (
            <a
              key={pl.id}
              href="#"
              className="flex items-center gap-3 rounded-md px-2 py-2 transition hover:bg-white/5"
            >
              <span className={`grid h-12 w-12 place-items-center rounded-md bg-gradient-to-br ${pl.coverColor} text-lg`}>
                {pl.cover}
              </span>
              <div>
                <p className="text-sm font-medium text-white">{pl.title}</p>
                <p className="text-xs text-white/50">{pl.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </aside>
  )
}
