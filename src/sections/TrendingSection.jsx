import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'

const items = [
  'Shadow Slave',
  'Solo Leveling',
  'Lord of Mysteries',
  'ORV',
  'TBATE',
  'Reverend Insanity',
]

export default function TrendingSection() {
  return (
    <section className="mt-12">
      <h2 className="mb-6 text-5xl font-black">
        Trending Audio Novels
      </h2>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        slidesPerView={6}
        spaceBetween={20}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              
              <img
                src={`https://picsum.photos/400/600?random=${index}`}
                className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="p-4">
                <h3 className="text-lg font-bold">{item}</h3>

                <p className="mt-2 text-sm text-slate-400">
                  Fantasy • Action
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}