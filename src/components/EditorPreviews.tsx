export type EditorTabId = 'channels' | 'epg' | 'logos' | 'movies' | 'tmdb' | 'series' | 'categories';

export interface EditorTabInfo {
  id: EditorTabId;
  label: string;
  title: string;
  description: string;
  image: string;
  bullets: string[];
}

export const EDITOR_TABS: EditorTabInfo[] = [
  {
    id: 'channels',
    label: 'Channels',
    title: 'Fast, fluid, hard to break',
    image: '/img/ed-basic.webp',
    description:
      'Open a category, tick what you need and edit. Search, filters and your position are remembered when you switch editors.',
    bullets: [
      'Drag & drop ordering – single channel or many at once',
      'Bulk actions – delete, move or copy to another playlist',
      'Keyboard – up / down through channels',
      'Remembered name edits – set prefix removal or search & replace once; new channels are cleaned automatically',
    ],
  },
  {
    id: 'epg',
    label: 'TV guide (EPG)',
    title: 'EPG made easy',
    image: '/img/ed-epg.webp',
    description:
      'XMLTV guides per country, matched to channels automatically – even US local stations by their call letters.',
    bullets: [
      'Several guides per channel – pick the best source for each',
      'Smart station match – CBS 4 (KXLF) -> KXLF',
      'Full-day programme view – with programme pictures',
      'Automatic EPG search – works on a category, a selection or the whole playlist',
    ],
  },
  {
    id: 'logos',
    label: 'Logos',
    title: 'The logo studio',
    image: '/img/ed-logo.webp',
    description:
      'Logos from your EPG guides and online libraries, set in bulk and never re-compressed.',
    bullets: [
      'One logo for a whole category – or only the ticked channels',
      'Several sources – guides, TV logos, team and football logos',
      'Preview first – see the logo big before you set it',
      'Not-found list – jump straight to what still needs a manual search',
    ],
  },
  {
    id: 'movies',
    label: 'Movies',
    title: 'Movies & covers',
    image: '/img/ed-cover.webp',
    description:
      'Edit every movie, set covers and ratings, and fill in the information automatically.',
    bullets: [
      'Cover editor – set or replace posters',
      'Automatic cover search – only movies without a cover if you like',
      'Rating & year – shown in the list',
      'Same tools for series – one workflow for everything',
    ],
  },
  {
    id: 'tmdb',
    label: 'TMDB info',
    title: 'TMDB movie & series info',
    image: '/img/ed-movieinfo.webp',
    description:
      'Posters, backgrounds, plot, cast, genre and episode details. You choose exactly what gets applied.',
    bullets: [
      'Pick what to apply – title, year, poster, background, description, rating, genre',
      'Automatic for new content – new movies and series get info after every playlist update',
      'Full info page – posters, description and cast',
      'Episodes too – episode details for series',
    ],
  },
  {
    id: 'series',
    label: 'Series',
    title: 'Seasons & episodes',
    image: '/img/ed-series.webp',
    description: 'A big, clear Seasons & Episodes page with full episode editing.',
    bullets: [
      'Edit episodes – name, URL and more',
      'Browse seasons – easy to navigate',
      'TiviMate & Xtream ready – episodes output correctly',
      'Covers and TMDB – same tools as movies',
    ],
  },
  {
    id: 'categories',
    label: 'Categories',
    title: 'Category editor',
    image: '/img/ed-cat.webp',
    description:
      'Providers send hundreds of categories. Sort, rename, hide, merge and delete them without ever opening a stream.',
    bullets: [
      'Drag & drop order – categories for live, movies and series',
      'Merge & duplicate – combine or copy categories',
      'Delete empty categories – some players break on empty ones',
      'Recycle bin – deleted categories can be restored',
    ],
  },
];

export function BrowserFrame({
  url = 'editor.yourdomain.com',
  children,
}: {
  url?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131720] overflow-hidden shadow-lg select-none">
      <div className="px-3.5 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#171b24] flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">{url}</span>
      </div>
      {children}
    </div>
  );
}

export function EditorWorkspacePreview({ tab }: { tab: EditorTabId }) {
  const current = EDITOR_TABS.find((t) => t.id === tab) ?? EDITOR_TABS[0];
  return (
    <BrowserFrame url={`editor.yourdomain.com/${tab}`}>
      <img
        src={current.image}
        alt={`CBR TV Editor - ${current.title}`}
        width={1600}
        height={1000}
        loading="lazy"
        className="w-full h-auto block object-cover"
      />
    </BrowserFrame>
  );
}

export function AiSubScreenshots() {
  const screens = [
    {
      title: 'Proposals you control',
      desc: 'Approve one by one, or all at once.',
      url: 'editor.yourdomain.com/ai-proposals',
      img: '/img/ed-ai_approved.webp',
      alt: 'AI proposals approved',
    },
    {
      title: 'Detailed rules for every playlist',
      desc: 'What the AI may do, approval mode, countries to keep, protected categories, your own instructions.',
      url: 'editor.yourdomain.com/ai-rules',
      img: '/img/ed-ai_plcfg.webp',
      alt: 'Rules per playlist',
    },
    {
      title: 'Connect in a minute',
      desc: 'Pick a provider, load the models, paste the key, test the connection.',
      url: 'editor.yourdomain.com/ai-connect',
      img: '/img/ed-ai_conn.webp',
      alt: 'AI connection',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {screens.map((s) => (
        <figure key={s.title} className="space-y-3">
          <BrowserFrame url={s.url}>
            <img
              src={s.img}
              alt={s.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
          <figcaption className="text-sm">
            <b className="block font-bold text-slate-900 dark:text-white">{s.title}</b>
            <span className="text-slate-600 dark:text-slate-400">{s.desc}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function OneClickToolsSection() {
  const tools = [
    {
      title: 'Automatic EPG search',
      desc: 'Smart station match, several guides, close matches on request.',
      url: 'editor.yourdomain.com/tools/epg',
      img: '/img/ed-m_epgauto.webp',
      alt: 'Automatic EPG search',
    },
    {
      title: 'Automatic logo search',
      desc: 'Logos from your guides and online libraries.',
      url: 'editor.yourdomain.com/tools/logos',
      img: '/img/ed-m_logoauto.webp',
      alt: 'Automatic logo search',
    },
    {
      title: 'Name optimizer',
      desc: 'Remove country prefixes, symbols and quality tags in one go.',
      url: 'editor.yourdomain.com/tools/optimize',
      img: '/img/ed-m_optimize.webp',
      alt: 'Automatic name optimizer',
    },
    {
      title: 'TMDB info',
      desc: 'Posters, plot and ratings for movies and series.',
      url: 'editor.yourdomain.com/tools/tmdb',
      img: '/img/ed-m_tmdb.webp',
      alt: 'Automatic TMDB info',
    },
    {
      title: 'EPG sources',
      desc: 'Add XMLTV links (.xml or .xml.gz) with automatic country flags and scheduled updates.',
      url: 'editor.yourdomain.com/epg-sources',
      img: '/img/ed-epgsrc.webp',
      alt: 'EPG sources',
    },
    {
      title: 'Playlist settings',
      desc: 'Provider line, guides, refresh schedule and backup in one page.',
      url: 'editor.yourdomain.com/playlist-settings',
      img: '/img/ed-m_playlist.webp',
      alt: 'Playlist settings',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tools.map((tool) => (
        <figure key={tool.title} className="space-y-3">
          <BrowserFrame url={tool.url}>
            <img
              src={tool.img}
              alt={tool.alt}
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
          <figcaption className="text-sm">
            <b className="block font-bold text-slate-900 dark:text-white">{tool.title}</b>
            <span className="text-slate-600 dark:text-slate-400">{tool.desc}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function CustomersAndProxiesScreens() {
  return (
    <div className="space-y-14">
      {/* Split 1: Customer management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl font-bold">Customer management</h3>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li><b>Own line per customer</b> – M3U link and Xtream login</li>
            <li><b>Expiry &amp; connection limit</b> – per customer</li>
            <li><b>Own categories</b> – switch live, movie and series groups on or off</li>
            <li><b>Custom domain</b> – for providers that use a different address per user</li>
            <li><b>Several playlists</b> – one login that merges them all</li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <BrowserFrame url="editor.yourdomain.com/customers">
            <img
              src="/img/ed-users.webp"
              alt="Customer management"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
        </div>
      </div>

      {/* Split 2: Proxies & stream monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <BrowserFrame url="editor.yourdomain.com/monitor">
            <img
              src="/img/ed-monitor.webp"
              alt="Stream monitor"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
        </div>
        <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
          <h3 className="text-2xl font-bold">Proxies &amp; stream monitor</h3>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li><b>Direct or proxied</b> – stream straight from the provider, or through your own relay servers</li>
            <li><b>Server per customer</b> – choose which of your servers streams for each customer</li>
            <li><b>Live monitor</b> – see who is watching what, through which server, and bandwidth usage</li>
          </ul>
        </div>
      </div>

      {/* Split 3: Playlists & multi-user */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl font-bold">Playlists &amp; multi-user</h3>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li><b>Playlist manager</b> – all your providers on one dashboard, with a log of what changed on every refresh</li>
            <li><b>Editor users</b> – give people their own login with limits on playlists, customers, guides, proxies and AI use</li>
            <li><b>Own domain</b> – editor users can use their own domain for their customers</li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <BrowserFrame url="editor.yourdomain.com/playlists">
            <img
              src="/img/ed-playlists.webp"
              alt="Playlist manager"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
        </div>
      </div>

      {/* Bottom 2 extra config screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <figure className="space-y-3">
          <BrowserFrame url="editor.yourdomain.com/proxies">
            <img
              src="/img/ed-proxies.webp"
              alt="Proxy servers"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
          <figcaption className="text-sm">
            <b className="block font-bold text-slate-900 dark:text-white">Proxy servers</b>
            <span className="text-slate-600 dark:text-slate-400">
              Connect other servers and test the connection from the editor.
            </span>
          </figcaption>
        </figure>

        <figure className="space-y-3">
          <BrowserFrame url="editor.yourdomain.com/settings">
            <img
              src="/img/ed-settings.webp"
              alt="Editor settings"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block object-cover"
            />
          </BrowserFrame>
          <figcaption className="text-sm">
            <b className="block font-bold text-slate-900 dark:text-white">TMDB &amp; sports settings</b>
            <span className="text-slate-600 dark:text-slate-400">
              Choose what to apply and how event guides are filled.
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
