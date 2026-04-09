export default function Footer() {
  return (
    <footer className="relative bg-dark-bg border-t border-white/[0.04]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="text-brand"
              >
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="text-[17px] font-semibold tracking-tight text-white">
              Protein Tracker
              <span className="text-brand ml-1.5">Pro</span>
            </span>
          </a>

          {/* Tagline */}
          <p className="text-sm text-text-secondary max-w-sm">
            The smartest way to hit your daily protein goals — powered by AI,
            designed for real life.
          </p>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-[13px] text-text-secondary hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <a
              href="#"
              className="text-[13px] text-text-secondary hover:text-white transition-colors duration-300"
            >
              Terms of Use
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {/* Twitter/X */}
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] text-text-secondary hover:bg-white/[0.08] hover:text-white transition-all duration-300"
              aria-label="Follow us on X"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] text-text-secondary hover:bg-white/[0.08] hover:text-white transition-all duration-300"
              aria-label="Follow us on Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            {/* TikTok */}
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] text-text-secondary hover:bg-white/[0.08] hover:text-white transition-all duration-300"
              aria-label="Follow us on TikTok"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48V13.5a8.32 8.32 0 004.87 1.56h.71V11.6a4.83 4.83 0 01-.71.05 4.84 4.84 0 01-3.78-1.8v-3.16h3.49z" />
              </svg>
            </a>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/[0.06]" />

          {/* Copyright */}
          <p className="text-[12px] text-text-secondary/70">
            © 2025 Protein Tracker Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
