import HeroSection from '../sections/HeroSection'
import TrendingSection from '../sections/TrendingSection'
import NovelGrid from '../sections/NovelGrid'

export default function Home() {
  return (
    <main className="mx-auto max-w-[1600px] px-10 pb-20">
      <HeroSection />
      <TrendingSection />
      <NovelGrid />
    </main>
  )
}