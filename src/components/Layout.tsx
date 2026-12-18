import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ASSETS } from '../config/contact';
import { useRouter } from '../context/RouterContext';
import { useTheme } from '../hooks/useTheme';

interface NavLinkItem {
  label: string;
  to: string;
  matchPage?: 'home' | 'editor' | 'contact';
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Player & Panel', to: '/#player', matchPage: 'home' },
  { label: 'IPTV Editor', to: '/editor', matchPage: 'editor' },
  { label: 'Plans', to: '/#plans' },
  { label: 'FAQ', to: '/#faq' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { page, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [page]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fb] text-slate-900 dark:bg-[#0b0d11] dark:text-slate-100 transition-colors duration-200">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-amber-400 focus:text-slate-950 focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#f8f9fb]/85 dark:bg-[#0b0d11]/85 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 rounded-lg"
            style={{ fontFamily: '"Outfit", sans-serif' }}
          >
            <img
              src={ASSETS.icon}
              alt="CBR TV"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-cover"
            />
            <span>CBR TV</span>
          </a>

          {/* Zone 2: Primary navigation links (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.matchPage && page === item.matchPage;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-500 rounded-xs ${
                    isActive
                      ? 'text-slate-950 dark:text-white border-amber-500'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme switcher + Primary CTA + Mobile drawer toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-500/60 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="/contact?topic=demo"
              onClick={(e) => handleNavClick(e, '/contact?topic=demo')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 min-h-10 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] text-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              Try the demo
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-amber-500/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#0b0d11] px-4 py-4 space-y-1"
          >
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
            >
              IPTV Player
            </a>
            <a
              href="/#panel"
              onClick={(e) => handleNavClick(e, '/#panel')}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
            >
              Control Panel
            </a>
            <a
              href="/editor"
              onClick={(e) => handleNavClick(e, '/editor')}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
            >
              IPTV Editor &amp; AI Assistant
            </a>
            <a
              href="/#devices"
              onClick={(e) => handleNavClick(e, '/#devices')}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
            >
              Supported Devices
            </a>
            <a
              href="/#plans"
              onClick={(e) => handleNavClick(e, '/#plans')}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
            >
              Demo &amp; Plans
            </a>
            <a
              href="/#faq"
              onClick={(e) => handleNavClick(e, '/#faq')}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
            >
              FAQ
            </a>
            <div className="pt-2">
              <a
                href="/contact?topic=demo"
                onClick={(e) => handleNavClick(e, '/contact?topic=demo')}
                className="flex items-center justify-center w-full px-4 py-3 rounded-xl bg-[#ffb02e] text-[#1a1200] font-semibold text-base"
              >
                Try the demo
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0e1117]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-10">
          {/* Top Brand Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-slate-800/80">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="inline-flex items-center gap-2.5 text-lg font-bold whitespace-nowrap"
              style={{ fontFamily: '"Outfit", sans-serif' }}
            >
              <img
                src={ASSETS.icon}
                alt="CBR TV"
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg"
              />
              <span className="text-xl">CBR TV</span>
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
              Next-generation streaming app, self-hosted web control panel, and AI-powered playlist &amp; EPG editor.
            </p>
          </div>

          {/* 4-Column SEO Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            {/* Column 1: IPTV Player & Devices */}
            <div className="space-y-3">
              <p className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                IPTV Player &amp; Devices
              </p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <a href="/#player" onClick={(e) => handleNavClick(e, '/#player')} className="hover:text-amber-500 transition-colors">
                    Best IPTV Player for Android TV
                  </a>
                </li>
                <li>
                  <a href="/#devices" onClick={(e) => handleNavClick(e, '/#devices')} className="hover:text-amber-500 transition-colors">
                    Most Stable Player for FireStick 4K
                  </a>
                </li>
                <li>
                  <a href="/#devices" onClick={(e) => handleNavClick(e, '/#devices')} className="hover:text-amber-500 transition-colors">
                    NVIDIA Shield TV 4K/8K Player
                  </a>
                </li>
                <li>
                  <a href="/#player" onClick={(e) => handleNavClick(e, '/#player')} className="hover:text-amber-500 transition-colors">
                    Android TV Box M3U / M3U8 Player
                  </a>
                </li>
                <li>
                  <a href="/#stability-comparison" onClick={(e) => handleNavClick(e, '/#stability-comparison')} className="hover:text-amber-500 transition-colors">
                    Dual ExoPlayer &amp; Enhanced MPV Engines
                  </a>
                </li>
                <li>
                  <a href="/#screens" onClick={(e) => handleNavClick(e, '/#screens')} className="hover:text-amber-500 transition-colors">
                    Mobile &amp; Tablet Touch Gesture Player
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Control Panel & Fleet */}
            <div className="space-y-3">
              <p className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                Control Panel &amp; Fleet
              </p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <a href="/#stability-comparison" onClick={(e) => handleNavClick(e, '/#stability-comparison')} className="hover:text-amber-500 transition-colors">
                    Stability &amp; Architecture Benchmark
                  </a>
                </li>
                <li>
                  <a href="/#panel" onClick={(e) => handleNavClick(e, '/#panel')} className="hover:text-amber-500 transition-colors">
                    IPTV Player with Remote Control Panel
                  </a>
                </li>
                <li>
                  <a href="/#panel" onClick={(e) => handleNavClick(e, '/#panel')} className="hover:text-amber-500 transition-colors">
                    Centralized Multi-Room Fleet Sync
                  </a>
                </li>
                <li>
                  <a href="/#panel" onClick={(e) => handleNavClick(e, '/#panel')} className="hover:text-amber-500 transition-colors">
                    Remote Expiry &amp; Maintenance Mode
                  </a>
                </li>
                <li>
                  <a href="/#player" onClick={(e) => handleNavClick(e, '/#player')} className="hover:text-amber-500 transition-colors">
                    Parental PIN 4-Digit Category Lock
                  </a>
                </li>
                <li>
                  <a href="/#plans" onClick={(e) => handleNavClick(e, '/#plans')} className="hover:text-amber-500 transition-colors">
                    Custom Branded White-Label App
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: IPTV Editor & EPG Suite */}
            <div className="space-y-3">
              <p className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                IPTV Editor &amp; EPG Suite
              </p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <a href="/editor" onClick={(e) => handleNavClick(e, '/editor')} className="hover:text-amber-500 transition-colors">
                    Online IPTV Editor (M3U &amp; Xtream)
                  </a>
                </li>
                <li>
                  <a href="/editor" onClick={(e) => handleNavClick(e, '/editor')} className="hover:text-amber-500 transition-colors">
                    XMLTV EPG Editor &amp; Station Matcher
                  </a>
                </li>
                <li>
                  <a href="/editor" onClick={(e) => handleNavClick(e, '/editor')} className="hover:text-amber-500 transition-colors">
                    TMDB Movie &amp; Series Metadata Enricher
                  </a>
                </li>
                <li>
                  <a href="/editor#checker" onClick={(e) => handleNavClick(e, '/editor#checker')} className="hover:text-amber-500 transition-colors">
                    IPTV Live Stream Health Checker
                  </a>
                </li>
                <li>
                  <a href="/editor#aed" onClick={(e) => handleNavClick(e, '/editor#aed')} className="hover:text-amber-500 transition-colors">
                    PPV Smart Event AED Kick-Off Guide
                  </a>
                </li>
                <li>
                  <a href="/editor#ai" onClick={(e) => handleNavClick(e, '/editor#ai')} className="hover:text-amber-500 transition-colors">
                    AI Playlist Assistant (Gemini / Claude)
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Features & Support */}
            <div className="space-y-3">
              <p className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                Features &amp; Support
              </p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <a href="/#screens" onClick={(e) => handleNavClick(e, '/#screens')} className="hover:text-amber-500 transition-colors">
                    Dedicated Sports Fixtures &amp; Match Center
                  </a>
                </li>
                <li>
                  <a href="/#screens" onClick={(e) => handleNavClick(e, '/#screens')} className="hover:text-amber-500 transition-colors">
                    Interactive 10-Foot Leanback TV Guide
                  </a>
                </li>
                <li>
                  <a href="/#player" onClick={(e) => handleNavClick(e, '/#player')} className="hover:text-amber-500 transition-colors">
                    Permanent 1.5x Audio Volume Boost
                  </a>
                </li>
                <li>
                  <a href="/#player" onClick={(e) => handleNavClick(e, '/#player')} className="hover:text-amber-500 transition-colors">
                    Voice Remote Channel Jump &amp; Search
                  </a>
                </li>
                <li>
                  <a href="/contact?topic=demo" onClick={(e) => handleNavClick(e, '/contact?topic=demo')} className="hover:text-amber-500 transition-colors">
                    Request Free Player &amp; Panel Demo
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNavClick(e, '/contact')} className="hover:text-amber-500 transition-colors">
                    Contact via WhatsApp, Telegram &amp; Discord
                  </a>
                </li>
                <li>
                  <a href="llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                    AI Search Reference (llms.txt)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal disclaimer */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80">
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-4xl">
              CBR TV is an advanced media player, fleet device manager, and playlist/EPG editing toolset. It does not provide, host, broadcast, or sell any TV channels, movies, streams, or subscription services. Users are solely responsible for ensuring they possess the legal rights to any content loaded into the software. All third-party brand names, device marks, and trademarks mentioned (Android TV, FireStick, NVIDIA Shield, etc.) belong to their respective owners.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
