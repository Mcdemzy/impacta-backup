import { Link } from "react-router-dom";
import { ButtonLink } from "../../components/ui/Button";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { useInView } from "../../hooks/useInView";
import { ArrowRight } from "../../components/ui/icons";
import { cx } from "../../utils/cx";
import { PillarTiles } from "../../components/common/PillarTiles";
import { ManifestoTiles } from "../../components/common/ManifestoTiles";
import {
  explorePillarDetails,
  exploreIdentities,
  exploreWhereGoing,
} from "../../data/explore";

export default function ExplorePage() {
  useDocumentMeta({
    title:
      "Explore Impacta — A world of possibilities. One connected ecosystem.",
    description:
      "Impacta is an ideas-to-impact ecosystem built around the belief that imagination can unlock possibilities, creativity can reveal potential, and meaningful ideas can become experiences and opportunities that make a difference.",
  });

  return (
    <>
      <Hero />
      <Ambition />
      <VisionMission />
      <Manifesto />
      <FivePillars />
      <TwoIdentities />
      <WhereGoing />
      <AboutVivart />
      <ClosingCTA />
    </>
  );
}

/* ─────────────────────────  HERO  ───────────────────────── */

function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
        <div>
          <p
            className={cx(
              "w-fit rounded-full border border-accent/40 bg-[#000000A3] px-3 py-1 text-xs font-medium text-accent",
              "transition-all duration-500 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
          >
            Explore Impacta
          </p>

          <h1
            className={cx(
              "font-display mt-6 max-w-2xl text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl",
              "transition-all delay-100 duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            A world of possibilities.
            <br />
            One connected ecosystem.
          </h1>

          <p
            className={cx(
              "mt-6 max-w-xl text-base leading-relaxed text-text-secondary",
              "transition-all delay-200 duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            Impacta is an ideas-to-impact ecosystem built around the belief that
            imagination can unlock possibilities, creativity can reveal
            potential, and meaningful ideas can become experiences and
            opportunities that make a difference.
          </p>
        </div>

        <div className="lg:pt-4">
          <PillarTiles inView={inView} />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  AMBITION SPLIT  ───────────────────────── */

function Ambition() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16 py-16 sm:py-20 border-t border-border-subtle">
          <h2
            className={cx(
              "font-display text-2xl font-semibold leading-[1.1] tracking-[-0.015em] text-white sm:text-3xl lg:text-4xl",
              "transition-all duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            Our ambition is not simply to showcase what exists, but to explore
            what could exist.
          </h2>

          <div
            className={cx(
              "space-y-4 text-base leading-relaxed text-text-secondary",
              "transition-all delay-100 duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <p>
              We bring together stories, talent, culture, innovation,
              entertainment and initiatives under one evolving vision.
            </p>
            <p>
              To discover what is possible. To develop what has potential. To
              create what has not yet been imagined.
            </p>
            <p className="font-semibold text-accent">This is Impacta.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  VISION / MISSION  ───────────────────────── */

function VisionMission() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page pb-20">
      <div className="grid gap-4 md:grid-cols-2">
        <div
          className={cx(
            "rounded-card border border-border-subtle bg-surface p-6 sm:p-8",
            "transition-all duration-500 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center border border-accent/60 text-xs font-medium text-accent">
              V
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Vision
            </p>
          </div>
          <p className="mt-5 text-lg font-semibold leading-relaxed text-white sm:text-xl">
            To build a dynamic and globally relevant ecosystem that transforms
            imagination, creativity, talent and possibilities into meaningful
            experiences, opportunities and impact.
          </p>
        </div>

        <div
          style={{ transitionDelay: "80ms" }}
          className={cx(
            "rounded-card border border-border-subtle bg-surface p-6 sm:p-8",
            "transition-all duration-500 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center border border-accent/60 text-xs font-medium text-accent">
              M
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Mission
            </p>
          </div>
          <p className="mt-5 text-lg font-semibold leading-relaxed text-white sm:text-xl">
            To discover, develop, showcase and connect ideas, stories, talent
            and initiatives through creativity, technology, culture and
            enterprise.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  MANIFESTO BAND  ───────────────────────── */

function Manifesto() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-border-subtle"
    >
      {/* Background image with heavy overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/heroes/manifesto-bg.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-base/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-base/40 via-transparent to-base/60" />
      </div>

      <div className="container-page relative py-20 sm:py-28">
        <p className="text-sm font-semibold leading-[130%] text-accent">
          The Impacta manifesto
        </p>

        <div className="mt-6 max-w-4xl space-y-6">
          <p
            className={cx(
              "text-xl leading-relaxed text-text-secondary font-semibold sm:text-2xl",
              "transition-all duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            We believe in the power of imagination, the promise of untapped
            potential, and the courage to challenge what is possible.
          </p>
          <p
            className={cx(
              "text-xl leading-relaxed text-text-secondary font-semibold sm:text-2xl",
              "transition-all delay-100 duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            We bring ideas to life. We turn stories into experiences, talent
            into opportunity, challenges into possibilities, and possibilities
            into impact.
          </p>
          <p
            className={cx(
              "font-display text-2xl font-semibold leading-[110.00000000000001%] text-white sm:text-3xl",
              "transition-all delay-200 duration-700 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            We are here to create. To inspire. To build. To make a difference.
          </p>
        </div>

        <div className="mt-10">
          <ManifestoTiles inView={inView} />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  FIVE PILLARS LIST  ───────────────────────── */

function FivePillars() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page py-20">
      <div className="mb-10">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
          Five pillars. Infinite possibilities.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-text-secondary">
          Interconnected, not restrictive — a single Impacta project can embody
          several at once.
        </p>
      </div>

      <div className="divide-y divide-border-subtle border-y border-border-subtle">
        {explorePillarDetails.map((pillar, i) => (
          <div
            key={pillar.short}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={cx(
              "grid gap-4 py-6 sm:grid-cols-[40px_220px_1fr] sm:items-start sm:gap-8",
              "transition-all duration-500 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <span className="grid h-12 w-12 place-items-center border border-accent/60 text-lg font-medium text-accent">
              {pillar.short}
            </span>

            <div>
              <p className="text-lg font-semibold text-white">{pillar.title}</p>
              <p className="mt-1 text-sm text-accent">{pillar.tagline}</p>
            </div>

            <p className="text-sm leading-relaxed text-text-secondary sm:text-sm">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  TWO MEDIA IDENTITIES  ───────────────────────── */

function TwoIdentities() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page py-16 sm:py-20">
      <h2 className="font-display mb-8 text-2xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
        One master brand. Two media identities.
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {exploreIdentities.map((identity, i) => {
          const isLetters =
            "badgeStyle" in identity && identity.badgeStyle === "letters";
          const isFilled = "badgeFilled" in identity && identity.badgeFilled;
          const badgeColor =
            "badgeColor" in identity ? identity.badgeColor : undefined;

          return (
            <Link
              key={identity.id}
              to={identity.href}
              style={{ transitionDelay: `${i * 80}ms` }}
              className={cx(
                "group block rounded-card border border-border-subtle bg-surface p-6 transition-all duration-500 ease-out-expo",
                "hover:-translate-y-0.5 hover:border-border-strong",
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
              )}
            >
              <div className="flex items-center gap-2">
                {isLetters ? (
                  <div className="flex gap-1">
                    {"IMPACTA".split("").map((c, idx) => (
                      <span
                        key={idx}
                        className="grid h-6 w-6 place-items-center border border-accent/60 text-xs font-semibold text-accent"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span
                    className="grid h-7 w-7 place-items-center border text-sm font-bold"
                    style={
                      isFilled
                        ? {
                            backgroundColor: badgeColor,
                            borderColor: badgeColor,
                            color: "#fff",
                          }
                        : { borderColor: badgeColor, color: badgeColor }
                    }
                  >
                    {identity.badge}
                  </span>
                )}
                {"title" in identity && (
                  <p className="text-lg font-semibold text-white">
                    {identity.title}
                  </p>
                )}
              </div>

              <p className={`mt-5 text-sm font-semibold text-[${identity.badgeColor}]`}>{identity.subtitle}</p>
              <p className="mt-5 text-sm leading-relaxed text-text-secondary">
                {identity.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors">
                {identity.cta}
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────  WHERE IMPACTA IS GOING  ───────────────────────── */

function WhereGoing() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page py-16 sm:py-20">
      <h2 className="font-display mb-8 text-2xl font-semibold tracking-[-0.015em] text-white sm:text-4xl">
        Where Impacta is going
      </h2>

      <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {exploreWhereGoing.map((item, i) => (
          <div
            key={item}
            style={{ transitionDelay: `${i * 50}ms` }}
            className={cx(
              "flex items-start gap-3 py-4.5 border-t border-border-subtle",
              "transition-all duration-500 ease-out-expo",
              inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <span
              className="mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-accent"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-text-secondary">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────  ABOUT VIVART  ───────────────────────── */

function AboutVivart() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
        <div
          className={cx(
            "overflow-hidden rounded-card",
            "transition-all duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <img
            src="/images/heroes/initiatives-card.png"
            alt="A diverse team collaborating around a table"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div
          className={cx(
            "transition-all delay-100 duration-700 ease-out-expo",
            inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <p className="text-sm font-semibold leading-[130%] text-accent">
            About Vivart
          </p>
          <h2 className="font-display mt-5 text-2xl font-semibold leading-[1.15] tracking-[-0.015em] text-white sm:text-4xl">
            Imagination is only the beginning.
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-sm">
            <p>
              Vivart Communications and Allied Services Limited is a creative,
              media, communications and enterprise development company committed
              to transforming ideas into meaningful experiences, original
              intellectual properties, opportunities and ventures.
            </p>
            <p>
              Our work is driven by originality, curiosity, ambition and the
              conviction that there is always more to explore, create and
              achieve.
            </p>
          </div>

          <ButtonLink
            href="/about"
            variant="secondary"
            size="sm"
            trailingArrow
            className="mt-6"
          >
            Contact &amp; partnerships
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  CLOSING CTA  ───────────────────────── */

function ClosingCTA() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section ref={ref} className="container-page pb-24 pt-8">
      <div
        className={cx(
          "text-center",
          "transition-all duration-700 ease-out-expo",
          inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        <h2 className="font-display mx-auto max-w-4xl text-3xl font-bold leading-[100%] tracking-[-3%] text-white sm:text-4xl lg:text-5xl">
          The possibilities are not limited to what you see. They begin with
          what you dare to imagine.
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/channel-vivart" size="lg" trailingArrow>
            Explore Channel Vivart
          </ButtonLink>
          <ButtonLink href="/originals" variant="secondary" size="lg">
            Discover Originals
          </ButtonLink>
          <ButtonLink href="/initiatives" variant="secondary" size="lg">
            See Initiatives
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
