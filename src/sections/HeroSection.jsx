export default function HeroSection() {
  return (
    <section className="relative mt-8 overflow-hidden rounded-3xl border border-white/10">
      
      <img
        src="https://images6.alphacoders.com/135/1353380.jpeg"
        className="h-[650px] w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

      <div className="absolute left-12 top-1/2 max-w-[650px] -translate-y-1/2">
        <p className="mb-6 text-sm font-semibold tracking-[0.5em] text-orange-500">
          DARK FANTASY
        </p>

        <h1 className="text-7xl font-black leading-none">
          Shadow Slave
        </h1>

        <p className="mt-6 text-2xl leading-10 text-slate-300">
          A powerless boy enters a nightmare world ruled by ancient shadows.
        </p>

        <div className="mt-10 flex gap-5">
          <button className="rounded-xl bg-orange-500 px-8 py-5 text-lg font-bold text-black">
            ▶ Listen Now
          </button>

          <button className="rounded-xl border border-white/20 bg-white/10 px-8 py-5 text-lg font-semibold">
            + Bookmark
          </button>
        </div>
      </div>
    </section>
  )
}