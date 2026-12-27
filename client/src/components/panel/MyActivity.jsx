import { useState } from 'react'
import { Link } from 'react-router-dom'
import AccountForm from './AccountForm'
import ReviewCard from '../../cards/ReviewCard'
import { useReactionLists } from '../../hooks/useReactions'
import { media } from '../../data/media'
import { articles } from '../../data/articles'
import { activityTabs } from './activityTabs'

const ROUTES = { film: '/movies', series: '/series', game: '/games' }
const KINDS = { film: 'فیلم', series: 'سریال', game: 'بازی' }

// card link -> card props (likes and saves are stored as links)
const catalog = new Map([
  ...media.map((m) => [
    `${ROUTES[m.kind]}/${m.slug}`,
    { kind: m.kind, image: m.poster, title: m.title, sub: KINDS[m.kind], rating: m.rating ? `⭐ ${m.rating}` : '' },
  ]),
  ...articles.map((a) => [`/articles/${a.slug}`, { kind: 'article', image: a.heroImage, title: a.title, sub: 'مقاله', rating: '' }]),
])


const FILTERS = [['all', 'همه'], ['film', 'فیلم'], ['series', 'سریال'], ['game', 'بازی'], ['article', 'مقاله']]

/** Content of the "like", "save" and "account" tabs, shared by all panels */
export default function MyActivity({ tab }) {
  const lists = useReactionLists()
  const [filter, setFilter] = useState('all')

  const current = activityTabs.find((t) => t.id === tab && t.empty)
  // newest first
  const all = current
    ? lists[tab].filter((id) => catalog.has(id)).map((id) => ({ to: id, ...catalog.get(id) })).reverse()
    : []
  const items = filter === 'all' ? all : all.filter((item) => item.kind === filter)

  return (
    <>
        {!current ? (
          <AccountForm />
        ) : (
          <>
            {all.length > 0 && (
              <div className="rz-filters" style={{ marginBottom: 20 }}>
                {FILTERS.map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={filter === id ? 'active' : ''}
                    aria-pressed={filter === id}
                    onClick={() => setFilter(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            {items.length > 0 ? (
              <div className="grid-4">
                {items.map((item) => (
                  <ReviewCard key={item.to} {...item} />
                ))}
              </div>
            ) : all.length > 0 ? (
              <p className="rz-muted">در این دسته چیزی ندارید.</p>
            ) : (
              <div className="rz-box">
                <p>{current.empty}</p>
                <div className="rz-actions">
                  <Link className="rz-btn primary" to="/">رفتن به صفحه اصلی</Link>
                </div>
              </div>
            )}
          </>
        )}
    </>
  )
}
