// pages/not-found/index.tsx
import { ButtonLink } from '../../components/ui/Button'
import { ROUTES } from '../../constants/routes'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'

export default function NotFoundPage() {
  useDocumentMeta({ title: 'Page not found — Impacta' })

  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <div className="flex gap-3" aria-hidden="true">
        {'404'.split('').map((d, i) => (
          <span
            key={i}
            className="grid h-16 w-16 place-items-center rounded-lg border border-border-subtle bg-surface text-2xl font-bold text-accent sm:h-20 sm:w-20 sm:text-3xl"
          >
            {d}
          </span>
        ))}
      </div>
      <h1 className="mt-8 text-3xl font-bold text-white sm:text-4xl">
        This page wandered off.
      </h1>
      <p className="mt-3 max-w-md text-sm text-text-secondary">
        The link may be out of date, or the content may have been unpublished. Try
        searching, or head back home.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href={ROUTES.home}>Back to home</ButtonLink>
        <ButtonLink href={ROUTES.channelVivart} variant="secondary">
          Search Channel Vivart
        </ButtonLink>
      </div>
    </section>
  )
}