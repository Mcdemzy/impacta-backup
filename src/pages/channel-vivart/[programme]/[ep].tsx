import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { VideoPlayer } from "../../../components/common/VideoPlayer";
import { ShareModal } from "../../../components/common/ShareModal";
import { ChaptersDrawer } from "../../../components/common/ChaptersDrawer";
import { ArrowRight } from "../../../components/ui/icons";
import { findProgramme } from "../../../data/programmes";
import { slugify } from "../../../utils/slugify";
import { useDocumentMeta } from "../../../hooks/useDocumentMeta";
import { cx } from "../../../utils/cx";
import NotFoundPage from "../../not-found";
import type { Chapter } from "../../../types/content";
import { useDelayedFlag } from "../../../hooks/useDelayedFlag";
import { SkeletonRow } from "../../../components/feedback/SkeletonCard";

const relatedShows = [
  {
    id: "r1",
    title: "Sound of the City",
    meta: "Music · Live sessions",
    duration: "18:05",
    badge: "Channel Vivart",
    image: "/images/heroes/channel-vivart-card.png",
    href: "/channel-vivart/sound-of-the-city/live",
  },
  {
    id: "r2",
    title: "Festival of Masks",
    meta: "Culture · Live coverage",
    duration: "31:22",
    badge: "Channel Vivart",
    image: "/images/heroes/manifesto-bg.png",
    href: "/channel-vivart/festival-of-masks/featuring",
  },
  {
    id: "r3",
    title: "Night Shift",
    meta: "Drama · Vivart Originals",
    duration: "16:48",
    badge: "Vivart Original",
    badgeVariant: "original" as const,
    image: "/images/heroes/vivart-originals-card.png",
    href: "/channel-vivart/night-shift/night-shift",
  },
];

export default function ChannelVivartVideoPage() {
  const { programme: programmeSlug = "", ep: episodeSlug = "" } = useParams();

  const [shareOpen, setShareOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string | undefined>();

  const loading = useDelayedFlag(400);

  const programme = findProgramme(programmeSlug);
  const episode = programme?.episodes.find(
    (e) => slugify(e.title) === episodeSlug,
  );

  useDocumentMeta({
    title:
      programme && episode
        ? `${programme.title} · ${episode.title} — Channel Vivart`
        : "Not found — Channel Vivart",
    description: episode?.synopsis,
  });

  if (!programme || !episode) return <NotFoundPage />;

  const chapters: Chapter[] = episode.chapters ?? [];
  const currentIndex = programme.episodes.findIndex((e) => e.id === episode.id);
  const nextEpisode = programme.episodes[currentIndex + 1];

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://impacta.ng/channel-vivart/${programmeSlug}/${episodeSlug}`;

  return (
    <div className="container-page pb-16 pt-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-text-muted">
        <Link to="/channel-vivart" className="hover:text-white">
          ← Channel Vivart
        </Link>
        <span className="mx-2">›</span>
        <Link to="/channel-vivart" className="hover:text-white">
          {programme.title}
        </Link>
        <span className="mx-2">›</span>
        <span className="text-text-secondary">Episode {episode.number}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Main */}
        <div>
          <VideoPlayer
            poster={episode.thumbnail}
            title={episode.title}
            onOpenChapters={
              chapters.length > 0 ? () => setChaptersOpen(true) : undefined
            }
          />

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge variant="accent">Channel Vivart</Badge>
            {programme.genres.map((g) => (
              <Badge key={g} variant="muted">
                {g}
              </Badge>
            ))}
            <Badge variant="outline">{programme.ageRating}</Badge>
          </div>

          <h1 className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            {programme.title} · Episode {episode.number}: {episode.title}
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Published 2 Dec 2026 · {episode.duration} · Programme:{" "}
            {programme.title}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShareOpen(true)}
            >
              Share
            </Button>
            {nextEpisode && (
              <Link
                to={`/channel-vivart/${programmeSlug}/${slugify(nextEpisode.title)}`}
                className="group inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-white"
              >
                Next episode
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {episode.synopsis}
          </p>

          <dl className="mt-8 grid gap-6 border-t border-border-subtle pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wider text-text-muted">
                Director
              </dt>
              <dd className="mt-1 text-sm text-text-primary">
                {programme.about.director}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-text-muted">
                Producer
              </dt>
              <dd className="mt-1 text-sm text-text-primary">
                {programme.about.producer}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-text-muted">
                Rights
              </dt>
              <dd className="mt-1 text-sm text-text-primary">
                {programme.about.rights}
              </dd>
            </div>
          </dl>

          <section className="mt-12">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="font-display text-xl font-semibold text-white">
                More from this programme
              </h2>
              <span className="text-xs text-text-muted">
                {programme.episodes.length} episodes
              </span>
            </div>
            {loading ? (
              <div className="flex flex-col gap-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonRow key={i} />
                ))}
              </div>
            ) : (
              <ul className="flex flex-col gap-2">
                {programme.episodes.map((ep) => {
                  const isCurrent = ep.id === episode.id;
                  return (
                    <li key={ep.id}>
                      <Link
                        to={`/channel-vivart/${programmeSlug}/${slugify(ep.title)}`}
                        className={cx(
                          "flex items-center gap-4 rounded-xl border p-3 transition-colors",
                          isCurrent
                            ? "border-accent/40 bg-accent-muted"
                            : "border-border-subtle hover:border-border-strong hover:bg-elevated",
                        )}
                      >
                        <span className="w-6 text-center text-sm font-medium text-text-muted">
                          {ep.number}
                        </span>
                        <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-md">
                          <img
                            src={ep.thumbnail}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 py-0.5 text-[9px] text-white">
                            {ep.duration}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">
                            Episode {ep.number} · {ep.title}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs text-text-muted">
                            {ep.synopsis}
                          </p>
                        </div>
                        {isCurrent && (
                          <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-medium text-accent">
                            Playing
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside>
          <h2 className="font-display mb-4 text-lg font-semibold text-white">
            Related
          </h2>
          <div className="flex flex-col gap-4">
            {relatedShows.map((item) => (
              <Link key={item.id} to={item.href} className="group block">
                <div className="relative aspect-video overflow-hidden rounded-card">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={cx(
                      "absolute bottom-2 left-2 rounded-full border bg-black/40 px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm",
                      item.badgeVariant === "original"
                        ? "border-[#E5383F] text-[#E5383F]"
                        : "border-[#FFB347] text-[#FFB347]",
                    )}
                  >
                    {item.badge}
                  </span>
                  <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] text-white backdrop-blur-sm">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white group-hover:text-accent">
                  {item.title}
                </p>
                <p className="text-xs text-text-muted">{item.meta}</p>
              </Link>
            ))}
          </div>

          <div className="mt-8 rounded-card border border-border-subtle bg-surface p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-accent">
              Next essay
            </p>
            <p className="mt-2 text-sm text-white">
              Letters to Lagos — an essay series on the city after midnight.
            </p>
            <Link
              to="/stories"
              className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
            >
              Read the series
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </aside>
      </div>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        url={shareUrl}
        title={`${programme.title} · ${episode.title}`}
      />
      <ChaptersDrawer
        open={chaptersOpen}
        onClose={() => setChaptersOpen(false)}
        chapters={chapters}
        activeChapterId={activeChapterId}
        onSelect={(c) => {
          setActiveChapterId(c.id);
          setChaptersOpen(false);
        }}
      />
    </div>
  );
}
