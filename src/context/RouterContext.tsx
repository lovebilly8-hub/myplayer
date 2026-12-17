import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type RoutePage = 'home' | 'editor' | 'contact' | '404';

interface RouterState {
  page: RoutePage;
  search: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterState | null>(null);

function getRepoPrefix(): string {
  if (typeof window === 'undefined') return '';
  const isGithubPages = window.location.hostname.endsWith('.github.io');
  if (isGithubPages) {
    const segments = window.location.pathname.split('/').filter(Boolean);
    if (segments.length > 0 && !['editor', 'contact', 'index.html', '404.html'].includes(segments[0])) {
      return '/' + segments[0];
    }
  }
  return '';
}

function parseLocation(): { page: RoutePage; search: string; hash: string } {
  let clean = window.location.pathname.toLowerCase();
  const search = window.location.search;
  const hash = window.location.hash;

  const prefix = getRepoPrefix();
  if (prefix && clean.startsWith(prefix.toLowerCase())) {
    clean = clean.slice(prefix.length);
  }

  clean = clean.replace(/\/index\.html$/, '').replace(/\/$/, '');

  if (clean === '' || clean === '/') {
    return { page: 'home', search, hash };
  }
  if (clean === '/editor' || clean === '/editor.html') {
    return { page: 'editor', search, hash };
  }
  if (clean === '/contact' || clean === '/contact.html') {
    return { page: 'contact', search, hash };
  }
  return { page: '404', search, hash };
}

const PAGE_META: Record<RoutePage, { title: string; description: string }> = {
  home: {
    title: 'CBR TV – Custom IPTV Player & Control Panel for Android TV',
    description:
      'Your own IPTV player for Android TV, Fire TV, phone, Windows, Mac & Linux with a full web control panel and AI-powered playlist editor. Try a demo.',
  },
  editor: {
    title: 'IPTV Editor: M3U & Xtream Playlist, EPG Editor, AI | CBR TV',
    description:
      'Online IPTV editor for M3U and Xtream playlists: clean channels, add EPG, logos and TMDB info, check dead streams and let the AI assistant help. Try a demo.',
  },
  contact: {
    title: 'Request a Demo or Quote | CBR TV IPTV Player & Editor',
    description:
      'Ask for a free demo or a quote for the CBR TV IPTV player, control panel and editor. Message us on WhatsApp, Telegram or Discord.',
  },
  '404': {
    title: 'Page not found | CBR TV',
    description: 'The requested page could not be found on CBR TV.',
  },
};

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(parseLocation);

  useEffect(() => {
    const onPopState = () => {
      setLoc(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[loc.page];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, [loc.page]);

  useEffect(() => {
    if (loc.hash) {
      const id = loc.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [loc.page, loc.hash]);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    const prefix = getRepoPrefix();
    let target = to;
    if (prefix && to.startsWith('/')) {
      target = prefix + to;
    }

    const url = new URL(target, window.location.origin);
    const sameRoute =
      url.pathname === window.location.pathname && url.search === window.location.search;

    if (sameRoute && url.hash) {
      window.history.pushState(null, '', url.pathname + url.search + url.hash);
      const el = document.getElementById(url.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setLoc(parseLocation());
      return;
    }

    window.history.pushState(null, '', url.pathname + url.search + url.hash);
    setLoc(parseLocation());
  }, []);

  const value = useMemo(
    () => ({
      page: loc.page,
      search: loc.search,
      hash: loc.hash,
      navigate,
    }),
    [loc.page, loc.search, loc.hash, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
