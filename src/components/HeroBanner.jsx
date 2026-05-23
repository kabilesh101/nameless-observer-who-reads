export default function HeroBanner() {
  return (
    <section className="relative h-[520px] overflow-hidden rounded-2xl">

      <img
        src="https://images.alphacoders.com/131/1317638.jpeg"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      <div className="relative z-10 flex h-full items-end p-10">

        <div className="max-w-xl">

          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
            Dark Fantasy
          </p>

          <h1 className="text-6xl font-black">
            Shadow Slave
          </h1>

          <p className="mt-4 text-lg text-gray-300">
            A powerless boy enters a nightmare world ruled by ancient shadows.
          </p>

          <div className="mt-8 flex gap-4">

            <button className="rounded-lg bg-orange-500 px-6 py-3 font-bold text-black">
              ▶ Listen Now
            </button>

            <button className="rounded-lg border border-white/20 bg-white/10 px-6 py-3">
              + Bookmark
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}