import { Link } from 'react-router-dom'

export default function NovelCard({ novel }) {
  return (
    <Link to={`/novel/${novel.id}`}>

      <article className="group">

        <div className="overflow-hidden rounded-xl">

          <img
            src={novel.cover}
            alt={novel.title}
            className="h-[260px] w-full object-cover transition duration-300 group-hover:scale-105"
          />

        </div>

        <h3 className="mt-3 line-clamp-1 font-semibold">
          {novel.title}
        </h3>

        <div className="mt-1 flex items-center justify-between text-sm text-gray-400">

          <span>
            Chapter {novel.chapter}
          </span>

          <span>
            ★ {novel.rating}
          </span>

        </div>

      </article>

    </Link>
  )
}