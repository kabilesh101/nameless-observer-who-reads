import { useParams } from 'react-router-dom'

import Navbar from '../components/Navbar'

import { novels } from '../data/novels'

export default function NovelDetails() {
  const { id } = useParams()

  const novel = novels.find((item) => item.id === id)

  return (
    <div>

      <Navbar />

      <main className="mx-auto max-w-[1500px] px-6 py-10">

        <section className="grid gap-10 lg:grid-cols-[260px_1fr]">

          <img
            src={novel.cover}
            alt={novel.title}
            className="h-[380px] rounded-xl object-cover"
          />

          <div>

            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-orange-500">
              {novel.genre}
            </p>

            <h1 className="text-5xl font-black">
              {novel.title}
            </h1>

            <p className="mt-4 max-w-3xl text-gray-400">
              {novel.description}
            </p>

            <div className="mt-6 flex gap-3">

              <button className="rounded-lg bg-orange-500 px-6 py-3 font-bold text-black">
                ▶ Start Listening
              </button>

              <button className="rounded-lg border border-white/20 px-6 py-3">
                + Bookmark
              </button>

            </div>

          </div>

        </section>

        <section className="mt-12">

          <h2 className="mb-6 text-2xl font-bold">
            Audio Chapters
          </h2>

          <div className="space-y-2">

            {Array.from({ length: 20 }).map((_, index) => (

              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-[#222] bg-[#111] p-4 hover:bg-[#181818]"
              >

                <div>

                  <p className="font-semibold">
                    Chapter {index + 1}
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    12 mins
                  </p>

                </div>

                <button className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-black">
                  ▶ Play
                </button>

              </div>

            ))}

          </div>

        </section>

      </main>

    </div>
  )
}