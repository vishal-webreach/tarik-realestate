import { useState, useEffect, useRef, type ReactNode } from "react";
import { navLinks, siteConfig } from "../../data/site-config";
import { BASE_URL } from "../../lib/baseUrl";
import type { LogoImage } from "../../lib/branding";

interface HeaderProps {
  logos: { crest: LogoImage; wordmark: LogoImage; broker: LogoImage };
}

// Links the brokerage's name/logo to Tarik's KW profile once
// agent.brokerUrl is set (React twin of BrokerLink.astro).
function BrokerLink({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { brokerUrl, broker, fullName } = siteConfig.agent;
  if (!brokerUrl) return <span className={className}>{children}</span>;
  return (
    <a
      href={brokerUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${fullName} at ${broker} (opens in a new tab)`}
      className={`hover:text-gold transition-colors duration-200 focus-visible:outline-gold ${className}`}
    >
      {children}
    </a>
  );
}

export default function Header({ logos }: HeaderProps) {
  // TEMP: scroll-triggered color switching disabled — header stays in its
  // "scrolled" (cream bg) appearance permanently. To restore, remove the
  // hardcoded `true` below and un-comment the scroll listener useEffect.
  const [scrolled, setScrolled] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setScrolled(window.scrollY > 60);
  //   };
  //   window.addEventListener("scroll", handleScroll, { passive: true });
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  // Desktop: let the top bar scroll away with the page while the main row
  // stays pinned. Moves `top` rather than using a transform, which would
  // re-anchor the fixed mobile menu nested inside this header.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      const header = headerRef.current;
      if (!header) return;
      const barHeight = desktop.matches ? (topBarRef.current?.offsetHeight ?? 0) : 0;
      header.style.top = `${-Math.min(Math.max(window.scrollY, 0), barHeight)}px`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    desktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  // Lock body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-70 px-4 min-[360px]:px-6 lg:px-10 transition-[background-color,box-shadow] duration-500 ${
        scrolled
          ? "bg-cream/97 shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
      role="banner"
    >
      {/* Top bar (desktop) — brokerage on the left, tap-to-call/text on the right */}
      <div ref={topBarRef} className="hidden lg:block -mx-10 px-10 bg-charcoal">
        <div className="max-w-350 mx-auto h-9 flex items-center justify-between text-[12px] text-white/80">
          <p>
            {siteConfig.agent.fullName}, {siteConfig.agent.title} · <BrokerLink>{siteConfig.agent.broker}</BrokerLink>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 hover:text-gold transition-colors duration-200 focus-visible:outline-gold"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="shrink-0 text-gold" aria-hidden="true">
                <path d="M1.5 3.5C1.5 2.4 2.4 1.5 3.5 1.5h.6c.4 0 .8.25.95.63l.9 2.1c.17.4.07.87-.25 1.17l-.7.65c.6 1.2 1.5 2.1 2.7 2.7l.65-.7c.3-.32.77-.42 1.17-.25l2.1.9c.38.15.63.55.63.95v.6c0 1.1-.9 2-2 2C4.4 12.5 1.5 9.6 1.5 3.5z" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              Call {siteConfig.contact.phone}
            </a>
            <span className="w-px h-3.5 bg-white/25" aria-hidden="true" />
            <a
              href={siteConfig.contact.smsHref}
              className="inline-flex items-center gap-2 hover:text-gold transition-colors duration-200 focus-visible:outline-gold"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="shrink-0 text-gold" aria-hidden="true">
                <path d="M1.5 2.5h11v7h-6l-3 2.5v-2.5h-2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              Text {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-350 mx-auto">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logos — Tarik's (links home) beside the brokerage's */}
          <div className="flex items-center gap-2.5 min-[375px]:gap-3 xl:gap-4 shrink-0">
          <a
            href={BASE_URL}
            className="flex items-center gap-2 min-[375px]:gap-3 shrink-0 group focus-visible:outline-gold"
            aria-label="Tarik Real Estate — Home"
          >
            {/* Logo mark + wordmark — both use the client's real logo artwork.
                A drop-shadow is applied only while unscrolled, since the
                header sits directly over a bright photo there and the
                logo's fixed bronze/gray tones would otherwise wash out. */}
            <div
              className="relative w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 shrink-0 transition-[filter] duration-500"
              style={{
                filter: scrolled ? "none" : "drop-shadow(0 1px 3px rgba(0,0,0,0.55)) drop-shadow(0 0 10px rgba(0,0,0,0.25))",
              }}
            >
              <img {...logos.crest} alt="" className="w-full h-full object-contain" />
            </div>
            <img
              {...logos.wordmark}
              alt="Tarik Real Estate"
              className="h-6 min-[375px]:h-7 sm:h-8 w-auto max-w-none object-contain transition-[filter] duration-500"
              style={{
                filter: scrolled ? "none" : "drop-shadow(0 1px 3px rgba(0,0,0,0.55)) drop-shadow(0 0 10px rgba(0,0,0,0.25))",
              }}
            />
          </a>
            <span className="w-px h-8 bg-border-dark shrink-0" aria-hidden="true" />
            <BrokerLink className="shrink-0">
              <img
                {...logos.broker}
                alt="KW United — Keller Williams Realty"
                className="h-6 min-[375px]:h-7 xl:h-8 w-auto max-w-none"
              />
            </BrokerLink>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-5 2xl:gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-[11px] font-medium tracking-[0.1em] min-[1366px]:tracking-[0.18em] uppercase whitespace-nowrap transition-colors duration-300 hover:text-gold focus-visible:outline-gold ${
                  scrolled ? "text-charcoal-light" : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Desktop CTAs — open the shared enquiry modal through the
                data-enquiry-open click handler in BaseLayout.astro. The
                second one needs xl to fit beside the menu. */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                data-enquiry-open
                data-variant="consultation"
                className={`hidden xl:inline-flex items-center px-3 min-[1366px]:px-4 py-3 text-[11px] font-medium tracking-[0.08em] min-[1366px]:tracking-[0.12em] uppercase whitespace-nowrap border transition-all duration-300 focus-visible:outline-gold ${
                  scrolled
                    ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                    : "border-white/80 text-white hover:bg-white hover:text-charcoal"
                }`}
              >
                Book a Consultation
              </button>
              <button
                type="button"
                data-enquiry-open
                data-variant="homeValue"
                className="inline-flex items-center px-3 min-[1366px]:px-4 py-3 text-[11px] font-medium tracking-[0.08em] min-[1366px]:tracking-[0.12em] uppercase whitespace-nowrap border border-gold bg-gold text-white hover:bg-gold-dark hover:border-gold-dark transition-all duration-300 focus-visible:outline-gold"
              >
                Get My Free Home Value
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              ref={btnRef}
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.25 focus-visible:outline-gold rounded`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span
                className={`block h-[1.5px] w-6 transition-all duration-300 origin-center ${
                  scrolled ? "bg-charcoal" : "bg-white"
                } ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`}
              />
              <span
                className={`block h-[1.5px] w-6 transition-all duration-300 ${
                  scrolled ? "bg-charcoal" : "bg-white"
                } ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
              />
              <span
                className={`block h-[1.5px] w-6 transition-all duration-300 origin-center ${
                  scrolled ? "bg-charcoal" : "bg-white"
                } ${menuOpen ? "-rotate-45 translate-y-[-6.5px]" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`lg:hidden fixed inset-0 top-0 z-60 bg-charcoal transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col h-full pt-20 pb-10 px-8">
          {/* Close area at top */}
          <div className="flex justify-end mb-10">
            <button
              onClick={() => setMenuOpen(false)}
              className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white focus-visible:outline-gold rounded"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block py-4 border-b border-white/10 text-white/80 hover:text-gold font-serif text-2xl tracking-wide transition-colors duration-200 focus-visible:outline-gold"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto">
            {/* TEMP: "Let's Talk" CTA swapped for a direct-call button below.
                Restore by un-commenting this block and removing the phone
                button that follows.
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3.5 border border-gold text-gold text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-gold hover:text-white transition-all duration-300 focus-visible:outline-white"
            >
              Let's Talk
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            */}
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3.5 border border-gold text-gold text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-gold hover:text-white transition-all duration-300 focus-visible:outline-white"
              aria-label={`Call ${siteConfig.agent.fullName} at ${siteConfig.contact.phone}`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0" aria-hidden="true">
                <path d="M1.5 3.5C1.5 2.4 2.4 1.5 3.5 1.5h.6c.4 0 .8.25.95.63l.9 2.1c.17.4.07.87-.25 1.17l-.7.65c.6 1.2 1.5 2.1 2.7 2.7l.65-.7c.3-.32.77-.42 1.17-.25l2.1.9c.38.15.63.55.63.95v.6c0 1.1-.9 2-2 2C4.4 12.5 1.5 9.6 1.5 3.5z" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              {siteConfig.contact.phone}
            </a>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-colors duration-200 focus-visible:outline-gold"
                aria-label="Tarik Real Estate on Facebook"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-colors duration-200 focus-visible:outline-gold"
                aria-label="Tarik Real Estate on Instagram"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-colors duration-200 focus-visible:outline-gold"
                aria-label="Tarik Real Estate on TikTok"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16.5 2h-3v14.5a2.5 2.5 0 11-2.5-2.5c.17 0 .34.01.5.04V10.9a5.5 5.5 0 105.5 5.5V8.5a7.44 7.44 0 004.5 1.5v-3a4.5 4.5 0 01-4.5-4.5z" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-colors duration-200 focus-visible:outline-gold"
                aria-label="Message Tarik Real Estate on WhatsApp"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a9.98 9.98 0 00-8.62 15.02L2 22l5.12-1.34A10 10 0 1012 2z" />
                  <path d="M8.5 8.6c.2-.5.4-.6.7-.6h.5c.2 0 .3.1.4.3.2.4.6 1.4.7 1.5.1.2.1.3 0 .5-.1.2-.2.3-.3.4-.2.2-.3.3-.1.6.2.3.7 1 1.4 1.6.8.7 1.5 1 1.8 1.1.2.1.4.1.5-.1.2-.2.6-.7.8-.9.2-.2.3-.2.5-.1.2.1 1.3.6 1.5.7.2.1.4.2.4.3.1.2 0 .8-.2 1.1-.3.4-1.1.7-1.6.8-.5.1-1 .1-2.9-.7-1.9-.8-3.4-2.5-3.5-2.6-.1-.2-.9-1.2-.9-2.3 0-1.1.6-1.7.8-1.9z" />
                </svg>
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-medium">Tarik Real Estate</p>
              <p className="text-white/30 text-[10px] mt-1">Northern Virginia</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
