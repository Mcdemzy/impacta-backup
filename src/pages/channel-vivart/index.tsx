import { useState } from "react";
import { Link } from "react-router-dom";
import { ButtonLink } from "../../components/ui/Button";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { useInView } from "../../hooks/useInView";
import { ArrowRight } from "../../components/ui/icons";
import { cx } from "../../utils/cx";
import {
  channelCategories,
  trendingNow,
  newReleases,
  programmes,
  ctrlZBanner,
  type ChannelCategory,
} from "../../data/channels";
import { lagosAfterDark } from "../../data/programmes";
import { useDelayedFlag } from "../../hooks/useDelayedFlag";
import { SkeletonCard } from "../../components/feedback/SkeletonCard";

export default function ChannelVivartLandingPage() {
  useDocumentMeta({
    title: "Channel Vivart — Stories in motion",
    description:
      "Programmes, entertainment, documentaries, educational productions and cultural showcases — there is always something worth watching.",
  });

  const loading = useDelayedFlag(500);

  return (
    <>
      <FeaturedHero />
      <Subheader />
      <TrendingNow loading={loading} />
      <NewReleases loading={loading} />
      <ProgrammesSection loading={loading} />
      <CtrlZbanner />
    </>
  );
}

/* ─────────────────────────  HERO  ───────────────────────── */

function FeaturedHero() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={lagosAfterDark.hero}
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/60 to-base/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/40 to-transparent" />
      </div>

      <div className="container-page relative flex min-h-[520px] flex-col justify-end pb-14 pt-24 sm:min-h-[600px] sm:pb-20">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-fit rounded-full border border-accent/40 bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
            Featured programme
          </span>
          <span className="w-fit rounded-full border border-border-strong bg-base/60 px-3 py-1 text-xs font-medium text-text-secondary">
            New episode Friday
          </span>
        </div>

        <h1
          className={cx(
            "font-display mt-4 max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl",
            "transition-all duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          Lagos After Dark
        </h1>

        <p className="mt-3 text-sm text-text-secondary">
          Documentary · 6 episodes · 2026 · 13+
        </p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[16px]">
          When the city switches off its lights, a different Lagos switches on.
          Six nights with the drivers, nurses, musicians and dreamers who keep
          it moving.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink
            href="/channel-vivart/lagos-after-dark/the-bridge"
            size="lg"
            trailingArrow
          >
            Play episode 1
          </ButtonLink>
          <ButtonLink
            href="/channel-vivart/lagos-after-dark/the-bridge"
            variant="secondary"
            size="lg"
          >
            Episode guide
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  SUBHEADER + FILTER PILLS  ───────────────────────── */

function Subheader() {
  const [active, setActive] = useState<ChannelCategory>("All");

  return (
    <section className="container-page pt-14 pb-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
        <h2 className="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.015em] text-white sm:text-3xl lg:text-4xl">
          Channel Vivart. Stories in motion.
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-text-secondary">
          Programmes, entertainment, documentaries, educational productions and
          cultural showcases — there is always something worth watching.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {channelCategories.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={cx(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                isActive
                  ? "border-accent bg-accent text-white"
                  : "border-border-strong text-text-secondary hover:border-accent hover:text-white",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────  TRENDING NOW  ───────────────────────── */

function TrendingNow({ loading }: { loading: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            Trending now
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            What the ecosystem is watching this week
          </p>
        </div>
        <Link
          to="/channel-vivart/browse"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {trendingNow.map((item, i) => (
            <Link
              key={item.rank}
              to={item.href}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={cx(
                "group block transition-all duration-500 ease-out-expo",
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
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
                <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-white backdrop-blur-sm">
                  {item.duration}
                </span>
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span
                  className="font-display text-4xl font-bold leading-none text-transparent sm:text-5xl"
                  style={{ WebkitTextStroke: "1.5px #F5A524" }}
                  aria-hidden="true"
                >
                  {item.rank}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-semibold text-white sm:text-lg">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────  NEW RELEASES  ───────────────────────── */

function NewReleases({ loading }: { loading: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            New releases
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Fresh on Channel Vivart
          </p>
        </div>
        <Link
          to="/channel-vivart/browse"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {newReleases.map((item, i) => (
            <Link
              key={item.id}
              to={item.href}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={cx(
                "group block transition-all duration-500 ease-out-expo",
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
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
                <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-medium text-white">
                  {item.badge}
                </span>
                <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-white backdrop-blur-sm">
                  {item.duration}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-base font-semibold text-white">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────  PROGRAMMES  ───────────────────────── */

function ProgrammesSection({ loading }: { loading: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl">
            Programmes
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Series and recurring shows
          </p>
        </div>
        <Link
          to="/channel-vivart/browse"
          className="group flex shrink-0 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-white"
        >
          See all
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} variant="portrait" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {programmes.map((item, i) => (
            <Link
              key={item.id}
              to={item.href}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={cx(
                "group block transition-all duration-500 ease-out-expo",
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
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
                <span className="absolute bottom-2 left-2 rounded-full border border-[#FFB347] bg-black/40 px-2 py-0.5 text-[10px] font-medium text-[#FFB347] backdrop-blur-sm">
                  Channel Vivart
                </span>
                <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  {item.seasonChip}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-base font-semibold text-white">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────  CTRL Z BANNER  ───────────────────────── */

function CtrlZbanner() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page pb-20 pt-8">
      <div
        className={cx(
          "grid overflow-hidden rounded-card border border-border-subtle bg-surface md:grid-cols-[280px_1fr]",
          "transition-all duration-700 ease-out-expo",
          inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        <img
          src={ctrlZBanner.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-40 w-full object-cover md:h-full"
        />
        <div className="flex flex-col justify-center gap-2 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {ctrlZBanner.eyebrow}
          </p>
          <p className="font-display mt-1 text-lg font-semibold leading-tight text-white sm:text-2xl">
            {ctrlZBanner.title}
          </p>
          <p className="text-sm text-text-secondary">{ctrlZBanner.body}</p>
          <div className="mt-3">
            <ButtonLink
              href={ctrlZBanner.ctaHref}
              variant="secondary"
              size="sm"
              trailingArrow
            >
              {ctrlZBanner.ctaLabel}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
