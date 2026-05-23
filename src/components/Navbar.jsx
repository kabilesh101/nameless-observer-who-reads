import { Bell, Bookmark, Search, User } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur">
      <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-10">
        
        <div className="flex items-center gap-16">
          <div>
            <h1 className="text-[22px] font-black">
              <span className="text-orange-500">Nameless</span>
              ObserverWhoReads
            </h1>

            <p className="mt-1 text-[11px] tracking-[0.5em] text-slate-500">
              AUDIO WEBNOVELS
            </p>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            <a className="font-semibold hover:text-orange-400">Home</a>
            <a className="font-semibold hover:text-orange-400">Browse</a>
            <a className="font-semibold hover:text-orange-400">Bookmarks</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />

            <input
              placeholder="Search webnovels..."
              className="h-[46px] w-[280px] rounded-xl border border-white/10 bg-[#111] pl-12 pr-4 outline-none focus:border-orange-500"
            />
          </div>

          <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#111]">
            <Bell size={20} />
          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#111]">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}