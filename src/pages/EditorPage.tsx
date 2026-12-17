import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  Clock,
  Eraser,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  MonitorSmartphone,
  PenLine,
  Radio,
  RotateCcw,
  Sliders,
  Sparkles,
  Tv,
  Users,
  Wand2,
} from 'lucide-react';
import {
  AiSubScreenshots,
  BrowserFrame,
  CustomersAndProxiesScreens,
  EDITOR_TABS,
  EditorTabId,
  EditorWorkspacePreview,
  OneClickToolsSection,
} from '../components/EditorPreviews';
import { FaqAccordion, FaqItem } from '../components/FaqAccordion';
import { CONTACT } from '../config/contact';
import { useRouter } from '../context/RouterContext';

const ALL_16_CAPABILITIES = [
  { icon: Bot, title: 'AI assistant', desc: 'Chat with your playlist. It proposes clean-ups with a preview and waits for your approval.' },
  { icon: Sparkles, title: 'Smart AED for PPV', desc: 'Event channels get a correct guide automatically, with real kick-off times.' },
  { icon: Activity, title: 'Live stream checker', desc: 'Scan every channel like a player would and remove the dead ones.' },
  { icon: Layers, title: 'Xtream & M3U import', desc: 'Live, movies and series with all categories. Connection limit and expiry detected.' },
  { icon: Eraser, title: 'Offline clean-up', desc: 'Bulk delete or hide dead channels, per category or everywhere.' },
  { icon: Tv, title: 'Resolution detect', desc: 'See 1080p or 720p on working channels.' },
  { icon: PenLine, title: 'Remembered name edits', desc: 'Set a rule once on a category; new arrivals are cleaned automatically.' },
  { icon: Clock, title: 'Auto updaters', desc: 'Refresh by hour, weekday, type and category. See what was added or removed.' },
  { icon: Users, title: 'Customers', desc: 'M3U link and Xtream login per customer, expiry, connection limit, own categories and domain.' },
  { icon: Globe, title: 'Proxies & monitor', desc: 'Stream direct or through your relay servers, choose the server per customer, watch live streams.' },
  { icon: KeyRound, title: 'Multi-user', desc: 'Editor users with limits on playlists, customers, guides, proxies and AI use.' },
  { icon: RotateCcw, title: 'Backup & undo', desc: 'Back up and restore, with Undo and a recycle bin on every change.' },
  { icon: Sparkles, title: 'Recently added', desc: 'See what arrived in the last update in every editor.' },
  { icon: HardDrive, title: 'Remembers everything', desc: 'Search, filters and position are kept when you switch editors.' },
  { icon: Sliders, title: 'Clear config pages', desc: 'Big readable settings with tile pickers for categories and guides.' },
  { icon: MonitorSmartphone, title: 'Works on phones', desc: 'Touch-friendly lists, light & dark theme, bigger text option.' },
];

const EDITOR_FAQS: FaqItem[] = [
  {
    question: 'Does the editor include channels or subscriptions?',
    answer:
      'No. It is an editing and management tool only – no channels, movies or playlists are included or sold. You connect it to an IPTV service you are legally allowed to use.',
  },
  {
    question: 'Where does the editor run?',
    answer: 'On your own server, so your data stays with you.',
  },
  {
    question: 'Which AI can I use?',
    answer:
      'Google Gemini (free tier available), Anthropic Claude, Groq, OpenRouter, OpenAI or any OpenAI-compatible provider, with your own key. The AI only sees category and channel names, never your provider login.',
  },
  {
    question: 'Can the AI delete things by itself?',
    answer:
      'Only if you allow it. By default it prepares proposals with a preview and waits for your approval, and every change can be undone.',
  },
  {
    question: 'How big a playlist can it handle?',
    answer:
      'It is built for providers with hundreds of categories and 100,000+ channels, movies and series per playlist.',
  },
  {
    question: 'Can I try it first?',
    answer:
      'Yes – request an editor demo and we will show you the editor working with the player and the control panel.',
  },
  {
    question: 'What is an IPTV editor?',
    answer:
      'An IPTV editor is a tool that imports your provider’s playlist (M3U or Xtream Codes) so you can clean it up: rename, reorder, hide or delete channels, movies, series and categories, then add TV guide (EPG), logos and movie information before delivering the playlist to your viewers.',
  },
  {
    question: 'Can I edit M3U and Xtream playlists online?',
    answer:
      'Yes. The CBR TV Editor imports Xtream Codes logins and M3U links, handles live channels, movies and series with 100,000+ items, and gives each customer their own M3U link and Xtream login.',
  },
  {
    question: 'How do I add an EPG (XMLTV TV guide) to my IPTV playlist?',
    answer:
      'Add your XMLTV links (.xml or .xml.gz) as EPG sources, pick the guides for a playlist and run the automatic EPG search. A smart station match even finds US local channels by their call letters, and channels can use several guides.',
  },
  {
    question: 'How do I remove dead IPTV channels?',
    answer:
      'Use the live stream checker. It tests each channel like a real player, marks it working or offline, and lets you hide or delete all offline channels in one click. Deleted channels go to a recycle bin.',
  },
  {
    question: 'Does it work with TiviMate and other IPTV players?',
    answer:
      'Playlists from the editor use standard Xtream Codes and M3U formats, so they work with players that support those formats, for example TiviMate or the CBR TV player.',
  },
];

export default function EditorPage() {
  const { navigate } = useRouter();
  const [activeEditorTab, setActiveEditorTab] = useState<EditorTabId>('channels');
  const currentTab = EDITOR_TABS.find((t) => t.id === activeEditorTab) ?? EDITOR_TABS[0];

  return (
    <div>
      {/* Hero with Real Editor Screenshot */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 text-center">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 space-y-6">
          <p className="text-xs sm:text-sm font-medium text-amber-600 dark:text-[#ffb02e]">
            CBR TV Editor · Now with a built-in AI assistant
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.05] text-balance max-w-3xl mx-auto">
            Take your streaming{' '}
            <span className="bg-gradient-to-r from-[#ffb02e] to-orange-500 bg-clip-text text-transparent">
              to the next level.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Import any Xtream or M3U provider, clean tens of thousands of channels, movies and series, add EPG, logos and
            TMDB info, and deliver clean playlists to your customers. Do it by hand, with one-click tools – or just tell the
            AI.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('/contact?topic=editor')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold cursor-pointer"
            >
              Request an editor demo
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/#suite')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 font-semibold cursor-pointer"
            >
              See the full suite
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 pt-2">
            Xtream &amp; M3U · Gemini, Claude &amp; OpenAI-compatible · Smart AED for PPV · Live stream checker · EPG, Logos &amp; TMDB · Customers &amp; proxies · Self-hosted
          </p>

          <div className="pt-6 text-left">
            <BrowserFrame url="editor.yourdomain.com/channels">
              <img
                src="/img/ed-basic.webp"
                alt="CBR TV Editor channel editor"
                width={1600}
                height={1000}
                className="w-full h-auto block object-cover"
              />
            </BrowserFrame>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="py-10 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ['100k+', 'channels, movies & series per playlist'],
            ['1 click', 'EPG, logos & TMDB info'],
            ['0 effort', 'AI proposes, you approve'],
            ['100%', 'your server, your data'],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="text-3xl font-extrabold text-amber-600 dark:text-[#ffb02e] tabular-nums">{num}</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              From provider list to perfect playlist
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Every step of the workflow in one editor, from the import to the playlist your customer opens in their player.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['01', 'Import', 'Add each provider as its own playlist with an Xtream login or M3U link.'],
              ['02', 'Clean & enrich', 'Hide what you don’t need, fix names, add guides, logos and TMDB info – by hand, in bulk or with the AI.'],
              ['03', 'Add customers', 'Give each customer an M3U link and Xtream login with their own categories and expiry.'],
              ['04', 'Stay automatic', 'Auto updaters, remembered edits and Smart AED keep everything fresh on their own.'],
            ].map(([n, title, desc]) => (
              <div
                key={n}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-2.5"
              >
                <span className="inline-flex w-8 h-8 rounded-full bg-[#ffb02e] text-[#1a1200] font-bold text-sm items-center justify-center tabular-nums">
                  {n}
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant + 3 Sub-Screenshots */}
      <section id="ai" className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e]">
                Built-in AI assistant · New
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-balance">
                Tell it what you want. It sets up the playlist.
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Connect your own Google Gemini, Claude or any OpenAI-compatible key and talk to your playlist: “keep only UK
                and Spain, hide the rest, clean the names and find the missing guides.” The assistant reads your categories,
                prepares changes with a preview, and waits for you to press Approve.
              </p>
              <div className="space-y-2.5 text-sm">
                {[
                  ['01. Ask in plain words', 'Analyse, hide categories, clean names, match EPG, find logos, TMDB info or remove duplicates.'],
                  ['02. See a preview first', 'Every proposal shows categories, before -> after names, and how many items change.'],
                  ['03. Approve or reject', 'One by one or “Approve all”. Uses normal editor tools, so Undo always works.'],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-3.5">
                    <p className="font-bold text-slate-900 dark:text-white">{t}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{d}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <BrowserFrame url="editor.yourdomain.com/ai-chat">
                <img
                  src="/img/ed-ai_chat.webp"
                  alt="AI assistant chat"
                  width={1600}
                  height={1311}
                  className="w-full h-auto block object-cover"
                />
              </BrowserFrame>
            </div>
          </div>

          <AiSubScreenshots />

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Works with the AI you choose</b> – Google Gemini (free tier), Anthropic Claude, Groq, OpenRouter, OpenAI and more</span></div>
            <div className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Private by design</b> – the AI only sees category and channel names, never your provider login</span></div>
            <div className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>You stay in control</b> – “ask me first” or “apply automatically”; nothing deleted unasked</span></div>
            <div className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Made for teams</b> – daily limits per editor user, shared key or each user’s own key</span></div>
          </div>
        </div>
      </section>

      {/* Smart AED for PPV */}
      <section id="aed" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <BrowserFrame url="editor.yourdomain.com/smart-aed">
              <img
                src="/img/ed-aed.webp"
                alt="Smart AED event guide"
                width={1600}
                height={1000}
                className="w-full h-auto block object-cover"
              />
            </BrowserFrame>
          </div>

          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e]">
              Smart AED · Zero configuration
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              PPV &amp; event channels get a guide by themselves
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              PPV, UFC, boxing, football, NBA, NFL… Providers hide the event in the channel name and change it every day.
              The editor reads the name, finds the real match and builds a live programme guide.
            </p>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Reads the name</b> – “PPV 1 | Arsenal vs Chelsea 20:00 GMT” -&gt; event, teams, time zone</span></li>
              <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Finds the real match</b> – real kick-off and league from sports sources</span></li>
              <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Builds the EPG</b> – zero-gap guide delivered in your normal EPG link</span></li>
              <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Stays honest</b> – “Event ended” when the match is over, not a stale “Upcoming”</span></li>
              <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Per-channel control</b> – Auto, Force or Off, with a live “test a name” preview</span></li>
              <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Pictures</b> – team badges and league logos as programme and channel icons</span></li>
            </ul>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
              Supported events: PPV · UFC / MMA · Boxing · Football · NBA · NFL · NHL · MLB · Rugby · Tennis
            </p>
          </div>
        </div>
      </section>

      {/* Live Stream Checker */}
      <section id="checker" className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Live stream checker · New
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Know which channels really play. Remove the dead ones in one click.
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Providers keep dead links in their lists for months. The checker opens every live channel like a real player
              would and marks it working or offline, so your customers never click on a black screen again.
            </p>
          </div>

          {/* Setup Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Real stream test</b> – reads HLS playlists down to a real segment and verifies MPEG-TS video data</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Never hangs</b> – strict 5 to 15 second timeout per channel, you choose</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Looks like a player</b> – sends a VLC user-agent so providers do not block the check</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Gentle on your line</b> – 1 to 10 channels at a time</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Resolution</b> – shows 1080p, 720p and more for working channels</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Safe</b> – deleted channels go to the recycle bin and can be restored</span></li>
              </ul>
              <p className="text-xs text-slate-500 pt-1">
                Status indicators: Working (emerald) · Offline (crimson) · Unknown (amber)
              </p>
            </div>

            <div className="lg:col-span-7">
              <BrowserFrame url="editor.yourdomain.com/stream-checker">
                <img
                  src="/img/ed-ck_page.webp"
                  alt="Stream checker setup"
                  width={1600}
                  height={1111}
                  className="w-full h-auto block object-cover"
                />
              </BrowserFrame>
            </div>
          </div>

          {/* Results Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <BrowserFrame url="editor.yourdomain.com/stream-checker/results">
                <img
                  src="/img/ed-ck_results.webp"
                  alt="Stream checker results"
                  width={1600}
                  height={1111}
                  className="w-full h-auto block object-cover"
                />
              </BrowserFrame>
            </div>

            <div className="lg:col-span-5 space-y-3 order-1 lg:order-2">
              <h3 className="text-2xl font-bold">Every dead channel in one list</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Search, filter by category, re-check one channel, then hide or delete them all – or one category at a time.
                Status indicators also show next to every channel in the Basic editor, with a “show only offline” filter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Tab Editors Showcase */}
      <section id="editors" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              The editors
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">Built for huge playlists</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Providers send hundreds of categories and 100,000 streams. The editor keeps up – and always remembers where
              you were.
            </p>
          </div>

          <div role="tablist" aria-label="Editor modules" className="flex flex-wrap justify-center gap-2 mb-8">
            {EDITOR_TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={activeEditorTab === t.id}
                onClick={() => setActiveEditorTab(t.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeEditorTab === t.id
                    ? 'bg-[#ffb02e] text-[#1a1200]'
                    : 'bg-white dark:bg-[#141820] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-500/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-2xl font-bold">{currentTab.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{currentTab.description}</p>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                {currentTab.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <EditorWorkspacePreview tab={currentTab.id} />
            </div>
          </div>
        </div>
      </section>

      {/* One-Click Tools (6 Screenshot Cards) */}
      <section className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              One-click tools
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Automatic tools, with every change under your control
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Each tool has a clear settings page: choose the guides, the categories and what to apply. Then run it on a
              selection, a category or the whole playlist.
            </p>
          </div>
          <OneClickToolsSection />
        </div>
      </section>

      {/* Customers, Proxies & Teams */}
      <section id="customers" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Customers, proxies &amp; teams
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Deliver perfect playlists to every customer
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Every provider is a separate playlist with its own customers, guides and schedule. Each customer gets their own
              M3U link and Xtream login.
            </p>
          </div>
          <CustomersAndProxiesScreens />
        </div>
      </section>

      {/* All 16 Capabilities Grid */}
      <section className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Everything in one place
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              One editor for the whole workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALL_16_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-5"
                >
                  <Icon className="w-5 h-5 text-amber-600 dark:text-[#ffb02e] mb-3" />
                  <h3 className="font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Suite Cross-Links */}
      <section id="suite" className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              The complete set
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              The ultimate IPTV suite: player, control panel and editor
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Three tools that work together – a player your customers love, a panel that controls every device, and an editor
              that keeps every playlist clean.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 flex flex-col justify-between gap-4">
              <div>
                <Tv className="w-6 h-6 text-amber-600 dark:text-[#ffb02e] mb-3" />
                <h3 className="text-xl font-bold mb-2">CBR TV Player</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Your own branded IPTV app for Android TV, Fire TV, phones, Windows, Mac and Linux.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/#player')}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-sm font-semibold cursor-pointer"
              >
                Explore the player <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 flex flex-col justify-between gap-4">
              <div>
                <Radio className="w-6 h-6 text-amber-600 dark:text-[#ffb02e] mb-3" />
                <h3 className="text-xl font-bold mb-2">Control Panel</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Manage every device, playlist, group, guide and setting remotely from one web panel.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/#panel')}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-sm font-semibold cursor-pointer"
              >
                Explore the panel <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border-2 border-amber-500 bg-white dark:bg-[#141820] p-6 flex flex-col justify-between gap-4">
              <div>
                <Wand2 className="w-6 h-6 text-amber-600 dark:text-[#ffb02e] mb-3" />
                <h3 className="text-xl font-bold mb-2">CBR TV Editor</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Clean, enrich and deliver playlists – with an AI assistant, Smart AED and a live stream checker.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact?topic=editor')}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] text-sm font-semibold cursor-pointer"
              >
                Request an editor demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-white dark:bg-[#0e1117] border-t border-slate-200 dark:border-slate-800/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Questions, answered</h2>
          </div>
          <FaqAccordion items={EDITOR_FAQS} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-amber-500/10 to-white dark:to-[#141820] px-6 py-12 sm:py-16 text-center space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e]">
              Get started
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold max-w-2xl mx-auto text-balance">
              Ready to take your streaming to the next level?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Ask for a demo of the editor, the player and the control panel – before you decide.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact?topic=editor')}
                className="px-6 py-3 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm cursor-pointer"
              >
                Request an editor demo
              </button>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 font-semibold text-sm"
              >
                WhatsApp
              </a>
              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 font-semibold text-sm"
              >
                Telegram
              </a>
              <a
                href={CONTACT.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 font-semibold text-sm"
              >
                Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
