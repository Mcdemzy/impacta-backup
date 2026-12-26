import { Link } from 'react-router-dom'
import { ButtonLink, Button } from '../../components/ui/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { useInView } from '../../hooks/useInView'
import { useToast } from '../../components/feedback/ToastProvider'
import { cx } from '../../utils/cx'
import { ArrowRight } from '../../components/ui/icons'
import { IntroVideo } from '../../components/common/IntroVideo'
import {
  homeChannels,
  homePillars,
  homeFeatured,
  homeVivartChannelStrip,
  homeOriginals,
  homeInitiatives,
  homeStories,
} from '../../data/home'
import { ImpactaTiles } from '../../components/common/ImpactaTiles'

export default function HomePage() {
  useDocumentMeta({
    title: 'Impacta — One Spark. Infinite Worlds. Endless Impact.',
    description:
      'Impacta brings together creativity, talent, culture, innovation and initiatives with the power to make a difference.',
  })

  return (
    <>
      <IntroVideo />
      <Hero />
      <IntroSplit />
      <ChannelCards />
      <Pillars />
      <FeaturedWeek />
      <ChannelVivartBlock />
      <OriginalsBlock />
      <InitiativesBlock />
      <StoriesBlock />
      <WaitlistCTA />
    </>
  )
}

/* ─────────────────────────  HERO  ───────────────────────── */

function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/heroes/home-hero.png"
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-base/30 via-base/70 to-base/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/40 to-transparent" />
      </div>

      <div className="container-page relative flex min-h-[500px] flex-col justify-end pb-14 pt-24 sm:min-h-[610px] sm:pb-32">
        <p
          className={cx(
            'w-fit rounded-full border border-[#FF6B1A66] bg-[#000000A3] px-2.5 py-0.5 text-xs font-medium text-[#FF6B1A]',
            'transition-all duration-500 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          )}
        >
          An ecosystem by Vivart
        </p>

        <h1
          className={cx(
            'font-display mt-6 max-w-xl text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl',
            'transition-all delay-500 duration-700 ease-out-expo',
            inView ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
          )}
        >
          One Spark. Infinite Worlds. Endless Impact.
        </h1>

        <p
          className={cx(
            'mt-6 max-w-xl text-text-secondary sm:text-lg',
            'transition-all delay-700 duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          Imagination leads. Possibilities unfold.
        </p>

        {/* CHANGED: flex-col on mobile → buttons stack full-width; row at sm+ */}
        <div
          className={cx(
            'mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap',
            'transition-all delay-1000 duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <ButtonLink href="/explore" size="lg" trailingArrow className="w-full sm:w-auto">
            Explore Impacta
          </ButtonLink>
          <ButtonLink href="/waitlist" variant="secondary" size="lg" className="w-full sm:w-auto">
            Join the waitlist
          </ButtonLink>
        </div>

        <ImpactaTiles inView={inView} />
      </div>
    </section>
  )
}

/* ─────────────────────────  INTRO SPLIT  ───────────────────────── */

function IntroSplit() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section ref={ref} className="container-page py-12 sm:py-16 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
        <h2
          className={cx(
            'font-display text-2xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl',
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          More than you imagined.
          <br />
          More than you expected.
        </h2>

        <div
          className={cx(
            'min-w-0 max-w-md space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[15px]',
            'transition-all delay-100 duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <p>
            Impacta brings together creativity, talent, culture, innovation and initiatives
            with the potential to make a difference.
          </p>
          <p>
            From original productions and compelling stories to educational experiences,
            cultural showcases and new ideas, this is a place where possibilities find
            expression.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  CHANNEL CARDS  ───────────────────────── */

function ChannelCards() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section ref={ref} className="container-page pb-16 sm:pb-20">
      {/* CHANGED: 1 col mobile / 2 cols md / 4 cols desktop — matches reference */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {homeChannels.map((channel, i) => (
          <Link
            key={channel.id}
            to={channel.href}
            style={{
              transitionDelay: `${i * 80}ms`,
              ['--card-color' as string]: channel.color,
            }}
            className={cx(
              'channel-card group relative block overflow-hidden rounded-card border border-border-subtle bg-surface',
              // CHANGED: taller on mobile since it's full-width now
              'h-[280px] sm:h-[340px] lg:h-[400px]',
              'transition-all duration-500 ease-out-expo',
              'hover:-translate-y-1',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <img
              src={channel.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0AF2] via-[#0A0A0A1A] to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col p-4 sm:p-5">
              <span
                className="grid h-7 w-7 place-items-center border-[1.5px] text-sm font-semibold transition-colors duration-300 sm:h-8 sm:w-8"
                style={
                  channel.filled
                    ? {
                        backgroundColor: channel.color,
                        borderColor: channel.color,
                        color: '#FFFFFF',
                      }
                    : {
                        borderColor: channel.color,
                        color: channel.color,
                      }
                }
                aria-hidden="true"
              >
                {channel.badge}
              </span>

              <p className="mt-3 text-xl font-semibold leading-tight text-white sm:text-xl lg:text-2xl">
                {channel.label}
              </p>

              <p className="mt-1.5 line-clamp-2 text-xs text-white/70 sm:text-sm">
                {channel.blurb}
              </p>

              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors duration-300 group-hover:text-[var(--card-color)] sm:text-sm">
                Enter
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  PILLARS  ───────────────────────── */

function Pillars() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref}>
      <div className="container-page py-12 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex w-full flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
              Five pillars. Infinite possibilities.
            </h2>
            <Link
              to="/explore"
              className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
            >
              Discover Impacta
              <ArrowRight
                size={14}
                className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* CHANGED: 2-col mobile, 3-col tablet, 5-col desktop — matches reference */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {homePillars.map((pillar, i) => (
            <div
              key={pillar.id}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={cx(
                'rounded-md border border-border-subtle bg-base p-4 transition-all duration-500 ease-out-expo sm:p-5',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              )}
            >
              <span className="grid h-10 w-10 place-items-center border border-accent/50 text-2xl font-medium text-accent sm:h-12 sm:w-12 sm:text-3xl">
                {pillar.short}
              </span>
              <p className="mt-4 text-lg font-semibold text-white sm:mt-5 sm:text-xl">
                {pillar.title}
              </p>
              <p className="mt-1.5 text-xs text-text-muted sm:mt-2">{pillar.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  FEATURED WEEK  ───────────────────────── */

function FeaturedWeek() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12 sm:py-16">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="grid gap-1">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            Featured this week
          </h2>
          <p className="text-sm text-text-secondary">
            Selected videos, productions and stories
          </p>
        </div>
        <Link
          to="/channel-vivart"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight
            size={14}
            className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* CHANGED: 1-up mobile, 2-up tablet, 4-up desktop — matches reference */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeFeatured.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              'group block overflow-hidden rounded-card',
              'transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-video overflow-hidden rounded-card">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <span
                className={cx(
                  'absolute bottom-3 left-3 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm',
                  item.badgeVariant === 'original'
                    ? 'border-[#E5383F] bg-black/40 text-[#E5383F]'
                    : 'border-[#FFB347] bg-black/40 text-[#FFB347]'
                )}
              >
                {item.badge}
              </span>

              <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                {item.duration}
              </span>
            </div>

            <div className="p-3">
              <p className="text-lg font-semibold text-white sm:text-xl">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  CHANNEL VIVART BLOCK  ───────────────────────── */

function ChannelVivartBlock() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div
          className={cx(
            'transition-all duration-700 ease-out-expo',
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          )}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center border-[1.5px] border-[#F5A524] text-sm font-bold text-[#F5A524]">
              C
            </span>
            <p className="text-lg font-semibold text-white">Channel Vivart</p>
          </div>

          <h2 className="font-display mt-4 text-2xl font-semibold leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl">
            Stories worth watching. Experiences worth sharing.
          </h2>
          <p className="mt-4 text-sm text-text-secondary">
            Explore programmes, entertainment, documentaries, educational content and cultural
            experiences from across the Impacta ecosystem.
          </p>
          <ButtonLink
            href="/channel-vivart"
            variant="secondary"
            size="sm"
            trailingArrow
            className="mt-5"
          >
            Explore Channel Vivart
          </ButtonLink>
        </div>

        {/* CHANGED: 1-up mobile, 2-up sm+, matches reference mobile 1-up */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:max-w-3xl">
          {homeVivartChannelStrip.map((item, i) => (
            <Link
              key={item.id}
              to={item.href}
              style={{ transitionDelay: `${100 + i * 80}ms` }}
              className={cx(
                'group block overflow-hidden rounded-card',
                'transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
                inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              )}
            >
              <div className="relative aspect-video overflow-hidden rounded-card">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute bottom-3 left-3 rounded-full border border-[#FFB347] bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-[#FFB347] backdrop-blur-sm">
                  {item.badge}
                </span>

                <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                  {item.duration}
                </span>
              </div>
              <div className="p-3">
                <p className="text-[16px] font-semibold text-white">{item.title}</p>
                <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────  ORIGINALS BLOCK  ───────────────────────── */

function OriginalsBlock() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center bg-[#E5383F] text-sm font-bold text-white">
              V
            </span>
            <p className="text-lg font-semibold text-white">Vivart Originals</p>
          </div>
          <h2 className="font-display mt-4 max-w-lg text-2xl font-semibold leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl">
            Original ideas deserve extraordinary expression.
          </h2>
          <p className="mt-4 text-sm text-text-secondary">
            Discover distinctive films, series, documentaries, animation and other original
            productions developed under the Vivart creative vision.
          </p>
        </div>
        <ButtonLink href="/originals" variant="secondary" size="sm" trailingArrow>
          Discover Originals
        </ButtonLink>
      </div>

      {/* CHANGED: 2 cols mobile, 3 cols tablet, 4 cols desktop — matches reference */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {homeOriginals.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              'group block overflow-hidden rounded-card',
              'transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-card">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute bottom-3 left-3 rounded-full border border-[#E5383F] bg-black/40 px-2 py-0.5 text-[10px] font-medium text-[#E5383F] backdrop-blur-sm sm:px-2.5 sm:text-[11px]">
                Vivart Original
              </span>

              <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm sm:px-2 sm:text-[11px]">
                {item.chip}
              </span>
            </div>

            <div className="p-3">
              <p className="text-[16px] font-semibold text-white sm:text-xl">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  INITIATIVES BLOCK  ───────────────────────── */

function InitiativesBlock() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12 sm:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="grid gap-1.5">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            Ideas that move the world forward.
          </h2>
          <p className="text-sm text-text-secondary">
            Explore initiatives that bring people, talent and possibilities together.
          </p>
        </div>
        <Link
          to="/initiatives"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight
            size={14}
            className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* CHANGED: 1 col mobile, 2 cols md+ — matches reference */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {homeInitiatives.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={cx(
              'group block overflow-hidden rounded-card border border-border-subtle bg-surface',
              'transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-card sm:aspect-[16/8]">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                {item.categories.map((cat, idx) => (
                  <span
                    key={cat}
                    className={cx(
                      'rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm',
                      idx === 0
                        ? 'border-accent bg-black/40 text-accent'
                        : 'border-border-strong bg-black/40 text-text-secondary'
                    )}
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm text-text-secondary sm:mt-3">{item.blurb}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-accent-hover sm:mt-4">
                Explore initiative
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  STORIES BLOCK  ───────────────────────── */

function StoriesBlock() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <section ref={ref} className="container-page py-12 sm:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            Every story opens a world.
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Discover stories, perspectives and ideas shaping culture and creativity in Africa
            and beyond.
          </p>
        </div>
        <Link
          to="/stories"
          className="group hidden shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white sm:flex"
        >
          See all
          <ArrowRight
            size={14}
            className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* CHANGED: 2 cols mobile, 3 cols tablet, 4 cols desktop — matches reference */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {homeStories.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              'group block overflow-hidden rounded-card',
              'transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong',
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            <div className="relative aspect-[2/3] overflow-hidden rounded-card">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="py-3">
              <p className="text-[16px] font-semibold text-white sm:text-xl">{item.title}</p>
              <p className="mt-1 text-xs text-text-secondary sm:text-sm">{item.author}</p>
              <p className="mt-1 text-[11px] text-text-muted sm:text-xs">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────  WAITLIST CTA  ───────────────────────── */

function NextTiles({ inView }: { inView: boolean }) {
  const letters = 'NEXT'.split('')
  const rotations = [-5, 2, -3, 3]

  return (
    <div className="flex flex-wrap gap-2" aria-hidden="true">
      {letters.map((letter, i) => {
        const rotation = rotations[i] ?? 0
        return (
          <span
            key={i}
            style={{
              transitionDelay: `${300 + i * 70}ms`,
              transform: inView
                ? `translateY(0) rotate(${rotation}deg)`
                : `translateY(10px) rotate(${rotation}deg) scale(0.95)`,
            }}
            className={cx(
              'grid h-8 w-8 place-items-center border border-accent/50 text-sm font-medium text-accent',
              'will-change-transform',
              'transition-all duration-500 ease-out-expo',
              inView ? 'opacity-100' : 'opacity-0'
            )}
          >
            {letter}
          </span>
        )
      })}
    </div>
  )
}

function WaitlistCTA() {
  const { showToast } = useToast()
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section ref={ref} className="container-page pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div
        className={cx(
          'rounded-card border border-accent/40 bg-surface p-6 sm:p-10 lg:p-12',
          'transition-all duration-700 ease-out-expo',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        )}
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="grid gap-4">
            <NextTiles inView={inView} />
            <h2 className="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.015em] text-white sm:text-4xl">
              Be part of what&rsquo;s next.
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              Impacta is growing, and this is only the beginning. Join our waitlist to receive
              updates about new productions, initiatives, opportunities and developments across
              the ecosystem.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              showToast('Added to the waitlist — check your inbox')
            }}
            className="flex flex-col gap-4"
          >
            {/* CHANGED: 1 col mobile, 2 cols at lg (not sm) — matches reference (tablet shows stacked) */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="full-name" className="text-sm font-medium text-text-primary">
                  Full name
                </label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Adaeze Okafor"
                  className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-text-primary">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-11 rounded-md border border-border-subtle bg-transparent px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary">
              <span className="relative mt-0.5 inline-flex h-4 w-4 shrink-0">
                <input
                  type="checkbox"
                  name="consent"
                  className="peer h-4 w-4 cursor-pointer appearance-none rounded-[3px] border border-border-strong bg-transparent transition-colors checked:border-accent checked:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute inset-0 m-auto h-3 w-3 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                >
                  <path
                    fill="currentColor"
                    d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06L6.25 10.69l6.47-6.47a.75.75 0 0 1 1.06 0Z"
                  />
                </svg>
              </span>
              <span>
                I agree to receive relevant updates from Impacta and understand that I can
                withdraw at any time.
              </span>
            </label>

            <Button type="submit" size="lg" trailingArrow className="w-full">
              Join the waitlist
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}