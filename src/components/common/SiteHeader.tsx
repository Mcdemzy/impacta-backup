// components/common/SiteHeader.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../../components/ui/Logo";
import { ButtonLink } from "../../components/ui/Button";
import { primaryNav } from "../../constants/nav";
import { ROUTES } from "../../constants/routes";
import { MobileNavDrawer } from "./MobileNavDrawer";

interface SiteHeaderProps {
  variant?: "impacta" | "vivart-originals";
}

export function SiteHeader({ variant = "impacta" }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-base/20 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link to={ROUTES.home} className="shrink-0">
          <Logo variant={variant} className="scale-125"/>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="text-sm text-text-secondary transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/channel-vivart"
            aria-label="Browse and search Channel Vivart"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>

          <ButtonLink
            href={ROUTES.waitlist}
            size="sm"
            className="hidden sm:inline-flex"
          >
            Join waitlist
          </ButtonLink>

          <button
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-elevated hover:text-white lg:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
