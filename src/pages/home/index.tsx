import { Link } from "react-router-dom";
import { ButtonLink, Button } from "../../components/ui/Button";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { useInView } from "../../hooks/useInView";
import { useToast } from "../../components/feedback/ToastProvider";
import { cx } from "../../utils/cx";
import {
  homeChannels,
  homePillars,
  homeFeatured,
  homeVivartChannelStrip,
  homeOriginals,
  homeInitiatives,
  homeStories,
} from "../../data/home";

export default function HomePage() {
  useDocumentMeta({
    title: "Impacta — One Spark. Infinite Worlds. Endless Impact.",
    description:
      "Impacta brings together creativity, talent, culture, innovation and initiatives with the power to make a difference.",
  });

  return (
    <>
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
  );
}

/* ─────────────────────────  HERO  ───────────────────────── */

function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>();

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
        <p className="text-xs font-medium tracking-[0.2%] text-[#FF6B1A] border border-[#FF6B1A66] px-2.5 py-0.5 w-fit rounded-full">
          An ecosystem by Vivart
        </p>

        <h1
          className={cx(
            "mt-6 max-w-xl text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl font-[Bricolage_Grotesque]",
            "transition-all duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          One Spark. Infinite Worlds. Endless Impact.
        </h1>

        <p
          className={cx(
            "mt-6 max-w-xl text-text-secondary sm:text-lg",
            "transition-all delay-100 duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          Imagination leads. Possibilities unfold.
        </p>

        <div
          className={cx(
            "mt-6 flex flex-wrap gap-3",
            "transition-all delay-200 duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <ButtonLink href="/explore" size="lg">
            Explore Impacta
          </ButtonLink>
          <ButtonLink href="/waitlist" variant="secondary" size="lg">
            Join the waitlist
          </ButtonLink>
        </div>

        <ImpactaTiles inView={inView} />
      </div>
    </section>
  );
}

function ImpactaTiles({ inView }: { inView: boolean }) {
  const letters = "IMPACTA".split("");
  return (
    <div className="mt-10 flex flex-wrap gap-2" aria-hidden="true">
      {letters.map((letter, i) => (
        <span
          key={i}
          style={{ transitionDelay: `${300 + i * 60}ms` }}
          className={cx(
            "grid h-12 w-12 place-items-center rounded-[1px] border border-accent/50 font-bold text-accent sm:h-14 sm:w-14 sm:text-lg",
            "transition-all duration-500 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

/* ─────────────────────────  INTRO SPLIT  ───────────────────────── */

function IntroSplit() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
        <h2
          className={cx(
            "text-2xl font-semibold tracking-[-2%] text-white sm:text-3xl lg:text-4xl",
            "transition-all duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          More than you imagined.
          <br />
          More than you expected.
        </h2>
        <div
          className={cx(
            "space-y-4 text-sm text-text-secondary sm:text-base",
            "transition-all delay-100 duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <p>
            Impacta brings together creativity, talent, culture, innovation and
            initiatives with the potential to make a difference.
          </p>
          <p>
            From original productions and compelling stories to educational
            experiences, cultural showcases and new ideas, this is a place where
            possibilities find expression.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  CHANNEL CARDS  ───────────────────────── */

function ChannelCards() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page pb-20">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {homeChannels.map((channel, i) => (
          <Link
            key={channel.id}
            to={channel.href}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={cx(
              "group relative block overflow-hidden rounded-card border border-border-subtle bg-surface",
              "transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-border-strong",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={channel.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-2xl font-semibold text-white">
                  {channel.label}
                </p>
                <p className="mt-3 text-xs font-normal text-white/70">
                  {channel.blurb}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  PILLARS  ───────────────────────── */

function Pillars() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="">
      <div className="container-page py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="flex items-end justify-between w-full">
            <h2 className="text-2xl font-semibold text-white sm:text-4xl">
              Five pillars. Infinite possibilities.
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Discover Impacta →
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {homePillars.map((pillar, i) => (
            <div
              key={pillar.id}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={cx(
                "rounded-md border border-border-subtle bg-base p-5 transition-all duration-500 ease-out-expo",
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
              )}
            >
              <span className="grid h-12 w-12 place-items-center border border-accent/50 text-3xl font-medium text-accent">
                {pillar.short}
              </span>
              <p className="mt-5 text-xl font-semibold text-white">
                {pillar.title}
              </p>
              <p className="mt-2 text-xs text-text-muted">{pillar.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  FEATURED WEEK  ───────────────────────── */

function FeaturedWeek() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-16">
      <div className="mb-6 flex items-center justify-between">
        <div className="grid gap-1">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Featured this week
          </h2>
          <p className="text-sm text-text-secondary">
            Selected videos, productions and stories
          </p>
        </div>
        <Link
          to="/channel-vivart"
          className="text-sm text-text-secondary hover:text-white"
        >
          See all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {homeFeatured.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              "group block overflow-hidden rounded-card",
              "transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <p className="text-xl font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  CHANNEL VIVART BLOCK  ───────────────────────── */

function ChannelVivartBlock() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-16">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div
          className={cx(
            "transition-all duration-700 ease-out-expo lg:max-w-sm",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 text-center font-bold text-[#F5A524] border-[1.5px] border-[#F5A524]">
              C
            </span>

            <p className="text-lg font-semibold text-white">Channel Vivart</p>
          </div>

          <h2 className="mt-4 text-2xl font-semibold tracking-[-1.5%] leading-[114.99999999999999%] text-white sm:text-4xl">
            Stories worth watching. Experiences worth sharing.
          </h2>
          <p className="mt-4 text-sm text-text-secondary">
            Explore programmes, entertainment, documentaries, educational
            content and cultural experiences that celebrate the beauty of our
            people.
          </p>
          <ButtonLink
            href="/channel-vivart"
            variant="secondary"
            size="sm"
            className="mt-5"
          >
            Explore Channel Vivart →
          </ButtonLink>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:max-w-3xl">
          {homeVivartChannelStrip.map((item, i) => (
            <Link
              key={item.id}
              to={item.href}
              style={{ transitionDelay: `${100 + i * 80}ms` }}
              className={cx(
                "group block overflow-hidden rounded-card",
                "transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong",
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
              )}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-text-muted">{item.meta}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  ORIGINALS BLOCK  ───────────────────────── */

function OriginalsBlock() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 text-center font-bold text-white bg-[#E5383F]">
              V
            </span>

            <p className="text-lg font-semibold text-white">Vivart Originals</p>
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-4xl sm:max-w-lg">
            Original ideas deserve extraordinary expression.
          </h2>
          <p className="mt-4 text-sm text-text-secondary">
            Discover distinctive films, series, documentaries, animation and
            other original productions developed under the Vivart creative
            vision.
          </p>
        </div>
        <ButtonLink href="/originals" variant="secondary" size="sm">
          Discover Originals →
        </ButtonLink>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {homeOriginals.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              "group block overflow-hidden rounded-card",
              "transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <p className="text-xl font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  INITIATIVES BLOCK  ───────────────────────── */

function InitiativesBlock() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-16">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
          Ideas that move the world forward.
        </h2>
        <Link
          to="/initiatives"
          className="text-sm text-text-secondary hover:text-white"
        >
          See all →
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {homeInitiatives.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={cx(
              "group block overflow-hidden rounded-card border border-border-subtle bg-surface",
              "transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary">{item.blurb}</p>
              <span className="mt-4 inline-flex items-center text-sm text-accent transition-colors group-hover:text-accent-hover">
                Explore initiative →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  STORIES BLOCK  ───────────────────────── */

function StoriesBlock() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section ref={ref} className="container-page py-16">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Every story opens a world.
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Discover stories, perspectives and ideas shaping culture and
            creativity in Africa and beyond.
          </p>
        </div>
        <Link
          to="/stories"
          className="hidden text-sm text-text-secondary hover:text-white sm:inline"
        >
          See all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {homeStories.map((item, i) => (
          <Link
            key={item.id}
            to={item.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(
              "group block overflow-hidden rounded-card border border-border-subtle bg-surface",
              "transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-border-strong",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-text-muted">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  WAITLIST CTA  ───────────────────────── */

function NextTiles({ inView }: { inView: boolean }) {
  const letters = "NEXT".split("");
  return (
    <div className="flex flex-wrap gap-2" aria-hidden="true">
      {letters.map((letter, i) => (
        <span
          key={i}
          style={{ transitionDelay: `${300 + i * 60}ms` }}
          className={cx(
            "grid h-8 w-8 place-items-center rounded-[1px] border border-accent/50 font-medium text-accent text-sm",
            "transition-all duration-500 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

function WaitlistCTA() {
  const { showToast } = useToast();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page pb-20 pt-8">
      <div
        className={cx(
          "rounded-card border border-accent/40 bg-surface p-10 sm:p-14",
          "transition-all duration-700 ease-out-expo",
          inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="grid gap-4">
            <NextTiles inView={inView} />
            <h2 className="text-2xl font-semibold text-white sm:text-4xl">
              Be part of what&rsquo;s next.
            </h2>
            <p className="mt-3 text-sm text-text-secondary">
              Join the waitlist for early access to the Impacta ecosystem,
              including stories, experiences and opportunities.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast("Added to the waitlist — check your inbox");
            }}
            className="flex flex-col gap-3"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="relative flex flex-col gap-2">
                <label htmlFor="full-name" className="text-sm text-text-primary font-semibold">
                  Full name
                </label>
                <input
                  aria-label="Full name"
                  placeholder="Adaeze Okafor"
                  className="h-11 rounded-lg border border-border-subtle px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
                />
              </div>
              <div className="relative flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-text-primary font-semibold">
                  Email address
                </label>
                <input
                  aria-label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 rounded-lg border border-border-subtle px-3 text-sm text-white placeholder:text-text-disabled focus:border-accent focus:outline-none"
                />
              </div>
            </div>
            <label className="flex items-start gap-2 text-xs text-text-secondary">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-accent" />
              <span>
                I agree to receive relevant updates from Impacta and understand
                that I can withdraw at any time.
              </span>
            </label>
            <Button type="submit" size="md">
              Join the waitlist
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
