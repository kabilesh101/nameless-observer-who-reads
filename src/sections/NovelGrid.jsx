const novels = Array.from({ length: 20 })

export default function NovelGrid() {
  return (
    <section className="mt-14">
      <div className="grid grid-cols-2 gap-5">
        {novels.map((_, index) => (
          <div
            key={index}
            className="flex gap-5 rounded-2xl border border-white/10 bg-[#0f0f0f] p-4 transition hover:border-orange-500"
          >
            <img
              src={`https://picsum.photos/200/300?random=${index}`}
              className="h-[120px] w-[90px] rounded-xl object-cover"
            />

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold">
                  Shadow Slave
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Fantasy • Action
                </p>

                <p className="mt-4 line-clamp-2 text-sm text-slate-500">
                  A nightmare world filled with ancient monsters and dark powers.
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-yellow-400">
                  ★ 4.8
                </span>

                <button className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-black">
                  Listen
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center gap-3">
        {[1,2,3,4,5].map((page) => (
          <button
            key={page}
            className={`h-12 w-12 rounded-xl ${
              page === 1
                ? 'bg-orange-500 text-black'
                : 'bg-[#111] text-white'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </section>
  )
}