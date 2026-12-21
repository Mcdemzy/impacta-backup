// pages/originals/[series]/index.tsx
import { Link } from 'react-router-dom'
import { Badge } from '../../../components/ui/Badge'
import { Button, ButtonLink } from '../../../components/ui/Button'
import { EpisodeListItem } from '../../../components/common/EpisodeListItem'
import { ContentCard } from '../../../components/common/ContentCard'
import { crownOfIbadan } from '../../../data/series'
import { ROUTES } from '../../../constants/routes'
import { useDocumentMeta } from '../../../hooks/useDocumentMeta'
import { useParams } from 'react-router-dom'

const moreLikeThis = [
  {
    title: 'Night Shift',
    href: ROUTES.video('lagos-after-dark', 'night-shift'),
    image: '/images/posters/night-shift.webp',
    meta: 'Film · 2026',
    badge: 'Vivart Original',
  },
  {
    title: 'Letters Home',
    href: ROUTES.series('letters-home'),
    image: '/images/posters/letters-home.webp',
    meta: 'Series · 2025',
    badge: 'Vivart Original',
  },
  {
    title: 'The Inheritance',
    href: ROUTES.series('the-inheritance'),
    image: '/images/posters/the-inheritance.webp',
    meta: 'Film · 2025',
    badge: 'Vivart Original',
  },
  {
    title: 'Firelight',
    href: ROUTES.series('firelight'),
    image: '/images/posters/firelight.webp',
    meta: 'Documentary · 2027',
    badge: 'Vivart Original',
  },
  {
    title: 'The Paper Kite',
    href: ROUTES.series('the-paper-kite'),
    image: '/images/posters/paper-kite.webp',
    meta: 'Animation',
    badge: 'Vivart Original',
  },
]

export default function SeriesDetailPage() {
  const { series: slug } = useParams()
  const series = crownOfIbadan

  useDocumentMeta({
    title: `${series.title} — Vivart Originals`,
    description: series.synopsis,
  })

  if (slug !== series.slug) {
    // Fallback: show 404-ish — for now just the sample series
  }

  const season = series.seasons[0]

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
          <img
            src={series.hero}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base via-base/60 to-transparent" />
          <div className="container-page relative flex h-full flex-col justify-end pb-10">
            <div className="max-w-2xl">
              <Link
                to={ROUTES.originals}
                className="text-xs text-text-muted hover:text-white"
              >
                ← Vivart Originals · Drama
              </Link>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="accent">Vivart Original</Badge>
                <Badge variant="muted">Limited series</Badge>
              </div>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {series.title}
              </h1>
              <p className="mt-2 text-sm text-text-muted">
                {series.year} · {series.ageRating} · {series.seasonsCount} seasons ·{' '}
                {series.genres.join(' · ')}
              </p>
              <p className="mt-4 text-base text-text-secondary">
                {series.synopsis}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={ROUTES.video('crown-of-ibadan', 'the-funeral')} size="lg">
                  Play S1 E1
                </ButtonLink>
                <Button variant="secondary" size="lg">
                  Watch trailer
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_320px]">
        {/* Episodes */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Episodes</h2>
            <div className="flex gap-2">
              <Badge variant="accent">Season {season.number}</Badge>
              <Badge variant="muted">Season 2 · 2027</Badge>
            </div>
          </div>

          <ul className="flex flex-col gap-2">
            {season.episodes.map((ep, i) => (
              <li key={ep.id}>
                <EpisodeListItem
                  episode={ep}
                  href={ROUTES.video('crown-of-ibadan', ep.title.toLowerCase().replace(/\s+/g, '-'))}
                  active={i === 0}
                />
              </li>
            ))}
          </ul>

          <button className="mt-4 text-sm text-text-secondary hover:text-white">
            Show all episodes →
          </button>

          {/* More like this */}
          <div className="mt-12">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">More like this</h2>
              <a href="#" className="text-sm text-text-secondary hover:text-white">
                See all →
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {moreLikeThis.map((item) => (
                <ContentCard
                  key={item.title}
                  href={item.href}
                  image={item.image}
                  imageAlt={`${item.title} poster`}
                  title={item.title}
                  meta={item.meta}
                  badges={<Badge variant="accent">{item.badge}</Badge>}
                />
              ))}
            </div>
          </div>
        </div>

        {/* About sidebar */}
        <aside className="flex flex-col gap-6">
          <div className="rounded-card border border-border-subtle bg-surface p-5">
            <h3 className="text-sm font-semibold text-white">About</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-text-muted">Stars</dt>
                <dd className="mt-0.5 text-text-primary">
                  {series.about.stars.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Written by</dt>
                <dd className="mt-0.5 text-text-primary">{series.about.writtenBy}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Produced by</dt>
                <dd className="mt-0.5 text-text-primary">{series.about.producedBy}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Date</dt>
                <dd className="mt-0.5 text-text-primary">{series.about.date}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Language</dt>
                <dd className="mt-0.5 text-text-primary">{series.about.language}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Rights</dt>
                <dd className="mt-0.5 text-text-primary">{series.about.rights}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Extras</h3>
            <div className="flex flex-col gap-3">
              {series.extras.map((extra) => (
                <div
                  key={extra.id}
                  className="flex gap-3 rounded-lg border border-border-subtle bg-surface p-3"
                >
                  <img
                    src={extra.thumbnail}
                    alt=""
                    loading="lazy"
                    className="h-14 w-24 shrink-0 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{extra.title}</p>
                    <p className="text-xs text-text-muted">{extra.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}