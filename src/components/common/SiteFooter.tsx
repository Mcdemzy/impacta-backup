// components/common/SiteFooter.tsx
import { Link } from 'react-router-dom'
import { Logo } from '../../components/ui/Logo'
import { ROUTES } from '../../constants/routes'

const exploreLinks = [
  { label: 'Explore Impacta', href: ROUTES.home },
  { label: 'Channel Vivart', href: ROUTES.channelVivart },
  { label: 'Vivart Originals', href: ROUTES.originals },
  { label: 'Initiatives', href: ROUTES.initiatives },
  { label: 'Stories', href: ROUTES.stories },
]

const companyLinks = [
  { label: 'About Us', href: ROUTES.about },
  { label: 'Contact & Partnerships', href: ROUTES.about },
  { label: 'Join the Waitlist', href: ROUTES.waitlist },
  { label: 'Privacy policy', href: ROUTES.privacy },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-base">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-text-secondary">
              We are here to create. To inspire. To build. To make a difference.
            </p>
            <p className="mt-4 text-xs text-text-muted">
              An ecosystem by Vivart Communications and Allied Services Limited.
            </p>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Follow" links={socialLinks} external />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Vivart Communications and Allied Services Limited</p>
          <div className="flex items-center gap-4">
            <Link to={ROUTES.privacy} className="hover:text-white">
              Privacy
            </Link>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <span>Lagos, Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
  external,
}: {
  title: string
  links: { label: string; href: string }[]
  external?: boolean
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            {external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ) : (
              <Link
                to={link.href}
                className="text-sm text-text-secondary transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}