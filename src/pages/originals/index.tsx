import { Link } from 'react-router-dom'
import { ButtonLink } from '../../components/ui/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useInView } from '../../hooks/useInView'
import { ArrowRight } from '../../components/ui/icons'
import { cx } from '../../utils/cx'
import { crownOfIbadan } from '../../data/series'
import {
  originalsNew,
  originalsCatalogueTiles,
  upcomingFeature,
} from '../../data/originals'
import { pickImage } from '../../data/programmes'

export default function OriginalsLandingPage() {
  useDocumentMeta({
    title: 'Vivart Originals — Made to be different',
    description:
      'From films and documentaries to series, animation and original storytelling — discover distinctive works from the Vivart Originals label.',
  })

  return (
    <>
      <Hero />
      <IntroSplit />
      <CatalogueStrip />
      <NewOnOriginals />
      <UpcomingBanner />
    </>
  )
}

/* ─────────────────────────  HERO  ───────────────────────── */

function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const heroImg = pickImage('originals-hero')

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="grid lg:grid-cols-[1fr_1fr]">
        <div className="relative flex flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:py-28 lg:pl-8 lg:pr-12">
          <div className="mx-auto w-full max-w-md lg:mx-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-fit rounded-full border border-[#E5383F] px-3 py-1 text-xs font-medium text-[#E5383F]">
                Vivart Original
              </span>
              <span className="w-fit rounded-full border border-border-strong px-3 py-1 text-xs font-medium text-text-secondary">
                Season 1 out now
              </span>
            </div>

            <h1
              className={cx(
                'font-display mt-6 text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl',
                'transition-all duration-700 ease-out-expo',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              )}
            >
              Crown of
              <br />
              Ibadan
            </h1>

            <p className="mt-4 text-sm text-text-secondary">
              Drama series · 8 episodes · 2026 · 16+
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary sm:text-[16px]">
              {crownOfIbadan.synopsis}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/originals/crown-of-ibadan" size="lg" trailingArrow>
                Watch trailer
              </ButtonLink>
              <ButtonLink href="/originals/crown-of-ibadan" variant="secondary" size="lg">
                View series
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="relative aspect-square lg:aspect-auto lg:min-h-[560px]">
          <img
            src={heroImg}
            alt="Crown of Ibadan — series artwork"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  INTRO SPLIT  ───────────────────────── */

function IntroSplit() {
  const { ref } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
        <h2 className="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
          Vivart Originals. Made to be different.
        </h2>

        <div className="min-w-0 max-w-md space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[16px]">
          <p>
            From films and documentaries to series, animation and original storytelling, we
            believe every production should have a reason to exist and a story worth telling.
          </p>
          <p>
            Explore original works shaped by imagination, creativity and a commitment to
            memorable experiences.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  CATALOGUE STRIP  ───────────────────────── */

function CatalogueStrip() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
          Browse the catalogue
        </h2>
        <Link
          to="/originals/library"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {originalsCatalogueTiles.map((tile, i) => (
          <Link
            key={tile.id}
            to={tile.href}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={cx(
              'group relative block overflow-hidden rounded-card border border-border-subtle',
              'transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-[#E5383F]',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={tile.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-[16px] font-semibold text-white">{tile.label}</p>
                <p className="mt-0.5 text-xs text-white/70">{tile.count} titles</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  NEW ON ORIGINALS  ───────────────────────── */

function NewOnOriginals() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            New on Vivart Originals
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Films, series and documentaries released this season
          </p>
        </div>
        <Link
          to="/originals/library"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {originalsNew.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              'group block transition-all duration-500 ease-out-expo',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-card">
              <img
                src={item.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-full border border-[#E5383F] bg-black/40 px-2 py-0.5 text-[10px] font-medium text-[#E5383F] backdrop-blur-sm">
                Vivart Original
              </span>
              <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                {item.chip}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-[16px] font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  UPCOMING BANNER  ───────────────────────── */

function UpcomingBanner() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page pb-20 pt-8">
      <div
        className={cx(
          'grid overflow-hidden rounded-card border border-border-subtle bg-surface md:grid-cols-[1.1fr_1fr]',
          'transition-all duration-700 ease-out-expo',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        )}
      >
        <img
          src={upcomingFeature.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-56 w-full object-cover md:h-full"
        />
        <div className="flex flex-col justify-center gap-3 p-6 sm:p-10">
          <span className="w-fit rounded-full border border-accent/40 bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
            {upcomingFeature.badge}
          </span>
          <h2 className="font-display mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">
            {upcomingFeature.title}
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary">{upcomingFeature.blurb}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <ButtonLink href={upcomingFeature.primaryHref} variant="secondary" size="sm" trailingArrow>
              {upcomingFeature.primaryCta}
            </ButtonLink>
            <ButtonLink href={upcomingFeature.secondaryHref} size="sm">
              {upcomingFeature.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}