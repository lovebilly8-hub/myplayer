import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Film,
  Globe,
  HardDrive,
  History,
  KeyRound,
  Laptop,
  ListChecks,
  Lock,
  Maximize2,
  Mic,
  Minus,
  Monitor,
  Moon,
  PictureInPicture2,
  Play,
  Radio,
  Ratio,
  Send,
  Shield,
  Sliders,
  Smartphone,
  Star,
  Subtitles,
  Trophy,
  Tv,
  Users,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import { ControlPanelMockup, PANEL_SCREENS } from '../components/ControlPanelPreview';
import { FaqAccordion, FaqItem } from '../components/FaqAccordion';
import {
  PhonePlayerPreview,
  TvGuidePreview,
  TvHomePreview,
  TvMatchCenterPreview,
  TvPlayerOsdPreview,
} from '../components/TvScreenPreviews';
import { CONTACT } from '../config/contact';
import { useRouter } from '../context/RouterContext';

const PLAYER_FEATURES = [
  {
    icon: Tv,
    title: 'Live TV & ExoPlayer / MPV',
    desc: 'Immersive live streaming with hardware-accelerated ExoPlayer and enhanced MPV engines for buffer-free playback of live channels.',
  },
  {
    icon: Radio,
    title: 'Interactive 10-Foot EPG',
    desc: 'Browse current and upcoming programme schedules seamlessly with quick-jump channels and category filtering.',
  },
  {
    icon: Mic,
    title: 'Voice Channel Search',
    desc: 'Speak channel numbers (e.g. "Channel 5") or titles into your remote or microphone to jump instantly.',
  },
  {
    icon: Film,
    title: 'Rich TMDB Metadata',
    desc: 'Automatically fetches high-resolution posters, backdrops, ratings, runtime, cast, director, and plot summaries.',
  },
  {
    icon: History,
    title: 'Persistent Continue Watching',
    desc: 'Remembers your exact playback position across app restarts with a visual progress bar.',
  },
  {
    icon: Play,
    title: 'Auto-Play Next Episode',
    desc: 'Automatically transitions to the next episode in a series when the current one finishes.',
  },
  {
    icon: Star,
    title: 'Cast & Director Search',
    desc: 'Instantly search your entire movie and series library by actor, cast member, or director name from the Settings page.',
  },
  {
    icon: Trophy,
    title: 'Dedicated Sports Center',
    desc: 'Real-time sports fixture hub featuring live scores, match minutes, countdown timers, and league categorization.',
  },
  {
    icon: Activity,
    title: 'Full-Screen Match Cards',
    desc: 'Clean D-pad navigation that expands match cards to full screen for an immersive viewing experience.',
  },
  {
    icon: Sliders,
    title: 'Custom Audio Boost (1.5x)',
    desc: 'Permanent 1.5x software volume amplification boost for crystal-clear audio on quiet streams.',
  },
  {
    icon: Bell,
    title: 'Skip Intros & Recaps',
    desc: 'Automatically or manually skip VOD intros and recaps with a single on-screen click.',
  },
  {
    icon: Lock,
    title: 'Parental Control PIN Lock',
    desc: 'Secure adult categories and restricted content with a 4-digit PIN lock.',
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    desc: 'Fully localized interface supporting English, Spanish, French, German, Portuguese, Italian, and Arabic.',
  },
  {
    icon: Cpu,
    title: 'Auto-Start on Boot',
    desc: 'Optional setting to launch the app automatically when your Android TV Box or FireStick powers on.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Touch Gestures',
    desc: 'Touch gesture controls for volume, brightness, and double-tap seeking on Phones and Tablets.',
  },
];

const PANEL_FEATURES = [
  { icon: Tv, title: 'Devices', desc: 'Every install listed with model, Android version, app version, IP, last seen and what they are watching right now.' },
  { icon: Users, title: 'Groups', desc: 'Create Premium, Trial, Family… groups with their own settings, playlist, login and channel layout.' },
  { icon: ListChecks, title: 'Channels & favourites', desc: 'Drag categories into your order, hide the ones you don’t want, sort A–Z, and pin favourites per group.' },
  { icon: Sliders, title: 'TV guide manager', desc: 'Add XMLTV links (plain or .gz) with priority and time shift, test them, and target everyone, groups or single devices.' },
  { icon: KeyRound, title: 'Login per device', desc: 'Give a device or group its own server URL, username or password and test the login before saving.' },
  { icon: Radio, title: 'Playlists', desc: 'Xtream and M3U with a Test-connection button showing status, expiry and connections.' },
  { icon: Send, title: 'Commands & broadcast', desc: 'Refresh playlist or guide, clear cache, sign out, restart, show a message – to one device, a group or all.' },
  { icon: Shield, title: 'Access control', desc: 'Auto-approve or manual approval, block devices, expiry dates, maintenance mode and minimum app version.' },
  { icon: Clock, title: 'Activity log', desc: 'An audit trail of every admin action and device registration – never containing passwords.' },
];

const SETTINGS_ROWS = [
  ['Player', 'Video engine (ExoPlayer / Enhanced mpv / Built-in Android), live format HLS or MPEG-TS, default picture shape, sleep timer, auto-play next episode'],
  ['Network', 'Proxy / relay on-off and URL (for ISPs that block the provider), custom User-Agent'],
  ['Playlist & guide', 'Automatic playlist update interval, TV-guide refresh, provider guide on/off, hidden categories, hide adult content, start screen'],
  ['Recording & reminders', 'Allow recording, start-before / stop-after padding, reminder lead time'],
  ['Features', 'Switch Live TV, Movies, Series, TV Guide, Global search, Match Center and Recordings on or off per customer'],
  ['Metadata & sports', 'Push a TMDB key to every device, choose which leagues appear in Match Center'],
  ['Appearance', 'Accent colour and home-banner welcome text'],
  ['Parental control', '4-digit PIN and locked categories'],
  ['App control', 'Check-in interval, maintenance mode + message, minimum / latest app version, update download URL, one-time announcements'],
];

interface ComparisonRow {
  feature: string;
  category: string;
  cbr: string;
  standalone: string;
  generic: string;
  highlight?: boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Remote Web Control Panel',
    category: 'Fleet Management',
    cbr: 'Yes · Self-hosted & Cloud',
    standalone: 'No · Local box settings only',
    generic: 'No',
    highlight: true,
  },
  {
    feature: 'Dual Playback Engines',
    category: 'Stream Stability',
    cbr: 'Hardware ExoPlayer + Enhanced MPV',
    standalone: 'Single engine only',
    generic: 'Basic Android MediaPlayer',
    highlight: true,
  },
  {
    feature: 'Device Group Sync & Remote Config',
    category: 'Configuration',
    cbr: 'Instant remote sync to all screens',
    standalone: 'Manual backup file export/import',
    generic: 'Manual setup per box',
  },
  {
    feature: 'TV Box, FireStick & NVIDIA Shield',
    category: 'Hardware Decoding',
    cbr: 'Optimized 4K/8K hardware decode',
    standalone: 'Standard hardware decode',
    generic: 'Frame drops & high CPU',
  },
  {
    feature: 'Integrated AI EPG & Playlist Editor',
    category: 'Content Tooling',
    cbr: 'Built-in Suite (AI, TMDB, Smart AED)',
    standalone: 'None (External 3rd-party only)',
    generic: 'None',
    highlight: true,
  },
  {
    feature: 'Dedicated Sports Match Center',
    category: 'Live Fixtures',
    cbr: 'Real-time scores, minutes & countdowns',
    standalone: 'Grid guide only',
    generic: 'None',
  },
  {
    feature: 'Voice Remote Channel Search',
    category: '10-Foot Leanback UI',
    cbr: 'Yes (Speak channel number or name)',
    standalone: 'Limited or not available',
    generic: 'Keyboard only',
  },
  {
    feature: 'Custom 1.5x Audio Amplification',
    category: 'Audio Boost',
    cbr: 'Permanent software boost for quiet streams',
    standalone: 'Standard system volume',
    generic: 'No audio boost',
  },
  {
    feature: 'Remote Expiry & Device PIN Lock',
    category: 'Access & Control',
    cbr: 'Yes · Push lockout & expiry message',
    standalone: 'Local PIN only',
    generic: 'No controls',
  },
  {
    feature: 'Cross-Platform Availability',
    category: 'Ecosystem',
    cbr: 'Android TV, FireStick, Phones & Tablets, Win, Mac, Linux, Web',
    standalone: 'Single device type only',
    generic: 'Single device only',
  },
];

const HOME_FAQS: FaqItem[] = [
  {
    question: 'Why choose CBR TV over traditional standalone IPTV players for TV Box, FireStick & NVIDIA Shield?',
    answer:
      'Unlike traditional standalone players, which lock all your configuration inside a single local TV box, CBR TV provides both a world-class player and a centralized Web Control Panel. You get dual hardware-accelerated playback engines (ExoPlayer and enhanced MPV) for buffer-free streaming, plus the ability to manage playlists, hide categories, assign XMLTV EPG sources, set expiry dates, and lock adult channels remotely across all your Android TV, FireStick, NVIDIA Shield, Phones and Tablets simultaneously.',
  },
  {
    question: 'What makes CBR TV the most stable IPTV player without buffering?',
    answer:
      'CBR TV prevents stream drops and buffering through a dual-engine architecture: hardware-accelerated ExoPlayer delivers fast channel zapping for modern HLS and MPEG-TS streams, while our custom-tuned MPV engine seamlessly handles heavy bitrates, raw streams, variable framerates, and 4K/8K HDR video on NVIDIA Shield and Fire TV devices. Combined with configurable proxy relays and automatic stream reconnects, your playback remains silky smooth.',
  },
  {
    question: 'Does CBR TV work as an M3U and Xtream Codes player?',
    answer:
      'Yes. CBR TV provides 100% native support for standard M3U and M3U8 playlist URLs, as well as Xtream Codes API logins (Server URL, Username, and Password). It automatically organizes your content into Live TV, Movies, and TV Series, downloads high-resolution TMDB artwork, and matches your XMLTV EPG guide.',
  },
  {
    question: 'How does an IPTV player with a remote control panel benefit me or my customers?',
    answer:
      'Instead of re-typing long M3U URLs or credentials on every TV remote, every installed CBR TV app connects to your private self-hosted or cloud Web Control Panel. From any browser on your Computer, Phone or Tablet, you can assign playlists, re-order categories, update TV guides, push urgent notifications, lock accounts after expiration, and monitor device status in real time.',
  },
  {
    question: 'Is there an IPTV playlist and EPG editor included?',
    answer:
      'Yes. The companion CBR TV Editor gives you an online suite to import Xtream Codes or M3U playlists, clean 100,000+ channels, automatically match XMLTV EPG guides (with smart US local call-letter detection), enrich VOD with TMDB posters and cast, remove dead channels with a live stream health checker, and schedule live sports with Smart AED.',
  },
  {
    question: 'Does CBR TV include channels or subscriptions?',
    answer:
      'No. CBR TV is strictly a media player and fleet management software suite – no channels, movies, or playlists are included or sold. You (or your viewers) connect the player to your own legally acquired IPTV service via Xtream Codes or M3U URLs.',
  },
  {
    question: 'Can I rebrand the player with my own name, logo and accent colour?',
    answer:
      'Yes. Accent colours, home banner announcements, and category layouts are fully customizable from the panel. We also offer fully custom white-label builds featuring your own app name, package ID, launcher icon, and splash screen.',
  },
  {
    question: 'Where is the control panel hosted?',
    answer:
      'Your choice: we provide managed hosting, or you can self-host the panel on any lightweight Linux VPS with Docker or plain Node.js. It features a zero-dependency SQLite database, runs behind automatic HTTPS with Caddy, and ensures your data never leaves your infrastructure.',
  },
  {
    question: 'Which devices does the IPTV player run on?',
    answer:
      'CBR TV is optimized for Android TV, Google TV, Amazon Fire TV Stick (4K & Cube), NVIDIA Shield TV, generic Android TV Boxes, Android Phones and Tablets (with gesture touch controls), Windows 10/11, macOS (Apple Silicon & Intel), Linux (AppImage & deb), and an install-free Web Player.',
  },
  {
    question: 'Can I try CBR TV before deciding?',
    answer:
      'Yes. You can request a free demo that includes the APK to install on your Android TV, FireStick, Phone or Tablet, alongside credentials to explore the live Web Control Panel with your own test devices.',
  },
];

type ScreenModalId = 'home' | 'guide' | 'osd' | 'match' | null;

export default function HomePage() {
  const { navigate } = useRouter();
  const [activePanelIdx, setActivePanelIdx] = useState(0);
  const [modalScreen, setModalScreen] = useState<ScreenModalId>(null);
  const currentPanel = PANEL_SCREENS[activePanelIdx];

  return (
    <div>
      {/* Hero with Layered TV + Panel Dashboard Stage */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] rounded-full bg-radial from-amber-500/12 via-transparent to-transparent blur-2xl"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-medium text-amber-600 dark:text-[#ffb02e] tracking-wide">
                Player · Control Panel · AI-powered Editor
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] text-balance">
                CBR TV — Ultimate Streaming &amp; Entertainment Hub
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                CBR TV is a next-generation, high-performance streaming application designed specifically for Android TV,
                FireStick, TV Boxes, Phones and Tablets. Delivering a lightning-fast 10-foot television experience
                alongside touch controls for Phones and Tablets, CBR TV brings all your Live TV channels, VOD movies, TV series, and
                sports fixtures together into one unified, beautifully designed interface.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/contact?topic=general')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm sm:text-base transition-transform duration-150 hover:-translate-y-px cursor-pointer"
                >
                  Get your own app
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/#panel')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-slate-900 dark:text-slate-100 font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  Explore the control panel
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                {[
                  ['3', 'video engines'],
                  ['39', 'remote settings'],
                  ['7', 'languages'],
                  ['100%', 'self-hosted'],
                ].map(([val, label]) => (
                  <div key={label}>
                    <p className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">{val}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Layered Hero Stage: TV Frame + Overlapping Control Panel Dashboard */}
            <div className="lg:col-span-6">
              <div className="relative pb-14 sm:pb-20">
                <div className="w-[92%] rounded-2xl border-[6px] border-slate-800 shadow-2xl overflow-hidden bg-black">
                  <TvHomePreview />
                </div>
                <div className="w-[74%] ml-auto -mt-14 sm:-mt-20 relative z-10 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden bg-white dark:bg-[#141820]">
                  <ControlPanelMockup screenId="dashboard" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience & Suite */}
      <section className="py-16 sm:py-20 border-t border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Built for you
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Don't you want an IPTV app that is truly yours?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
              Stop sending customers to someone else’s app. Ship your own player, with your accent colour, your welcome
              message and your rules – and keep control after it is installed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'IPTV resellers & providers',
                desc: 'Give every subscriber your own branded app, approve or block devices, set expiry dates and push messages when a subscription ends.',
              },
              {
                num: '02',
                title: 'Hotels, bars & venues',
                desc: 'Lock a curated channel list on every box, hide what you don’t want guests to see and change it for all devices at once.',
              },
              {
                num: '03',
                title: 'Communities & families',
                desc: 'Manage the TVs of friends and family remotely: fix a setting, change a password, or lock adult categories behind a PIN.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-3"
              >
                <span className="text-xs font-mono font-semibold text-amber-600 dark:text-[#ffb02e]">{item.num}</span>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Complete Suite */}
          <div id="suite" className="pt-4">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
                The complete set
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
                The ultimate IPTV suite – smart from the playlist to the screen
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                One player, one control panel and one editor, built to work together. Clean the playlist, deliver it, and
                control every device.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-amber-500/60 bg-white dark:bg-[#141820] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Wand2 className="w-6 h-6 text-[#ffb02e]" />
                    <span className="text-xs font-semibold text-amber-600 dark:text-[#ffb02e]">New</span>
                  </div>
                  <h3 className="text-xl font-bold">CBR TV Editor</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Import Xtream or M3U, clean 100,000 channels, add EPG, logos and TMDB info – with an AI assistant, Smart
                    AED for PPV and a live stream checker.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/editor')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] text-sm font-semibold cursor-pointer"
                >
                  Explore the editor <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <Tv className="w-6 h-6 text-amber-600 dark:text-[#ffb02e]" />
                  <h3 className="text-xl font-bold">CBR TV Player</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Your own branded IPTV app for Android TV, Fire TV, Phones, Tablets, Windows, Mac and Linux.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/#player')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-sm font-semibold cursor-pointer"
                >
                  Explore the player <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <Sliders className="w-6 h-6 text-amber-600 dark:text-[#ffb02e]" />
                  <h3 className="text-xl font-bold">Control Panel</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Manage every device, playlist, group, guide and setting from one self-hosted web panel.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/#panel')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-sm font-semibold cursor-pointer"
                >
                  Explore the panel <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Player Features */}
      <section id="player" className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              ✨ Key Features &amp; Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Everything viewers expect from a premium IPTV app
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Built for the living-room TV remote first – and optimized for mobile touch gestures and computer playback.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PLAYER_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-5 hover:border-amber-500/60 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/12 text-amber-600 dark:text-[#ffb02e] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold mb-1.5">{feat.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Player Screens Full Gallery (All 5 screens visible simultaneously + click to enlarge) */}
      <section id="screens" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Player screens
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">A clean, dark, TV-first interface</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Big focus frames for the remote, gold accent you can recolour per customer, and fast navigation between Live TV,
              Movies, Series, Guide and Favourites.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <figure className="lg:col-span-7 space-y-2.5">
              <div className="group relative rounded-2xl border-[6px] border-slate-800 shadow-2xl overflow-hidden bg-black">
                <TvHomePreview />
                <button
                  type="button"
                  onClick={() => setModalScreen('home')}
                  aria-label="Enlarge Home screen preview"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="text-center text-sm text-slate-600 dark:text-slate-400">
                Home – continue watching, banner message, categories
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 space-y-2.5">
              <div className="group relative rounded-2xl border-[6px] border-slate-800 shadow-2xl overflow-hidden bg-black">
                <TvGuidePreview />
                <button
                  type="button"
                  onClick={() => setModalScreen('guide')}
                  aria-label="Enlarge TV Guide preview"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="text-center text-sm text-slate-600 dark:text-slate-400">
                TV Guide (EPG)
              </figcaption>
            </figure>

            <figure className="lg:col-span-7 space-y-2.5">
              <div className="group relative rounded-2xl border-[6px] border-slate-800 shadow-2xl overflow-hidden bg-black">
                <TvPlayerOsdPreview />
                <button
                  type="button"
                  onClick={() => setModalScreen('osd')}
                  aria-label="Enlarge Player OSD preview"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="text-center text-sm text-slate-600 dark:text-slate-400">
                Player – subtitles, audio, picture shape, sleep timer, record
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 space-y-2.5">
              <div className="group relative rounded-2xl border-[6px] border-slate-800 shadow-2xl overflow-hidden bg-black">
                <TvMatchCenterPreview />
                <button
                  type="button"
                  onClick={() => setModalScreen('match')}
                  aria-label="Enlarge Match Center preview"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="text-center text-sm text-slate-600 dark:text-slate-400">
                Match Center
              </figcaption>
            </figure>

            <figure className="lg:col-span-12 pt-4 space-y-3">
              <PhonePlayerPreview />
              <figcaption className="text-center text-sm text-slate-600 dark:text-slate-400">
                The same app on a Phone or Tablet
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Supported Devices */}
      <section id="devices" className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Supported devices
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              One player for the TV, the Phone and the Computer
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Android apps for TV Boxes, FireSticks, Phones and Tablets – plus native apps for Windows, macOS and Linux, and a
              web player that needs no install.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { icon: Tv, name: 'Android TV / Google TV', desc: 'NVIDIA Shield, Chromecast with Google TV, Xiaomi Mi Box, Sony/Philips TVs' },
              { icon: Radio, name: 'Amazon Fire TV', desc: 'Fire TV Stick, Fire TV Cube' },
              { icon: Monitor, name: 'TV Boxes', desc: 'Generic Android TV Boxes & set-top boxes' },
              { icon: Smartphone, name: 'Phones & Tablets', desc: 'Android Phones & Tablets with touch gesture controls for volume, brightness & double-tap seeking' },
              { icon: Laptop, name: 'Windows 10 & 11', desc: 'Installer with Start Menu · built-in 4K/8K player' },
              { icon: Laptop, name: 'macOS', desc: 'Native Apple Silicon (M1–M4) and Intel builds' },
              { icon: Cpu, name: 'Linux', desc: '.deb, AppImage & Raspberry Pi 5 ARM .deb' },
              { icon: Globe, name: 'Web Player', desc: 'iPhone, iPad and any modern browser – with casting' },
            ].map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.name}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-5 text-center space-y-2"
                >
                  <Icon className="w-7 h-7 text-amber-600 dark:text-[#ffb02e] mx-auto" />
                  <p className="font-bold text-base">{d.name}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{d.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-6 space-y-3">
              <h3 className="text-lg font-bold">Android compatibility</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Android 6.0 (API 23) and newer, built for Android 15 (API 35)</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>64-bit (arm64-v8a) and 32-bit (armeabi-v7a) processors</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Android TV Leanback launcher + remote voice search</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Picture-in-picture and resizable windows supported</span></li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-6 space-y-3">
              <h3 className="text-lg font-bold">Computers &amp; web</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Windows 10 / 11 installer; updates automatically</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>macOS: separate Apple Silicon and Intel builds</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Linux: .deb, AppImage, ARM64 .deb + optional mpv 4K/8K</span></li>
                <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Web player: Safari, Chrome, Edge &amp; Opera with AirPlay/Chromecast</span></li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-6 space-y-3">
              <h3 className="text-lg font-bold">Not available as a native app</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>— iPhone / iPad (use the Web Player)</li>
                <li>— Apple TV, Roku</li>
                <li>— Samsung Tizen and LG webOS smart TVs (without Android)</li>
              </ul>
              <p className="text-xs text-slate-500 pt-2">
                The control panel works in any modern browser on any Computer, Tablet or Phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Search & Executive Summary Fact Sheet */}
      <section id="fact-sheet" aria-labelledby="fact-sheet-heading" className="py-14 sm:py-18 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-1.5">
                AI Overview &amp; Specifications
              </p>
              <h2 id="fact-sheet-heading" className="text-2xl sm:text-3xl font-bold">
                CBR TV at a Glance: Technical Specifications &amp; Overview
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Direct reference facts verified for AI search engines, streaming technicians &amp; reviewers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-4 space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] text-amber-600 dark:text-[#ffb02e]">
                Stream Decoders
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">Dual ExoPlayer &amp; Enhanced MPV</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                ExoPlayer for ultra-fast HLS/MPEG-TS channel switching; MPV for uncompressed 4K/8K HDR, variable framerate, and audio sync.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-4 space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] text-amber-600 dark:text-[#ffb02e]">
                Device Optimization
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">FireStick, TV Box &amp; Shield 8K</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                10-foot Leanback UI, voice channel search remote integration, 1.5x audio volume boost, and auto-start on boot.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-4 space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] text-amber-600 dark:text-[#ffb02e]">
                Fleet Management
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">Self-Hosted Web Control Panel</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Built-in SQLite + Node.js. 4-layer inheritance (Factory -&gt; Global -&gt; Group -&gt; Device). Real-time remote cloud sync.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-4 space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] text-amber-600 dark:text-[#ffb02e]">
                Playlist &amp; EPG Tooling
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">AI Assistant &amp; Stream Checker</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                M3U/Xtream 100k+ streams, XMLTV US call-letter matcher, TMDB posters/ratings, PPV Smart AED, and dead stream detector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stability & Architecture Comparison Matrix */}
      <section id="stability-comparison" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Stability &amp; Architecture Benchmark
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-balance mb-4">
              Why CBR TV is the Most Stable IPTV Player with Remote Control Panel
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
              Looking for the best IPTV player for your <strong>TV Box</strong>, <strong>Amazon FireStick 4K</strong>, or{' '}
              <strong>NVIDIA Shield</strong>? See how CBR TV compares to traditional standalone apps and generic M3U players.
              Get buffer-free playback paired with a powerful remote Web Control Panel.
            </p>
          </div>

          {/* 3 Value Anchor Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/12 text-amber-600 dark:text-[#ffb02e] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold">Dual-Engine Buffer-Free Streaming</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Traditional standalone players rely on a single decoder. CBR TV integrates both hardware-accelerated <strong>ExoPlayer</strong> and{' '}
                <strong>Enhanced MPV</strong> to eliminate audio desync, video stutter, and stream drops on high-bitrate 4K/8K feeds.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/12 text-amber-600 dark:text-[#ffb02e] flex items-center justify-center">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold">Centralized Remote Web Control Panel</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Never waste time re-typing playlists or settings on TV remotes. Manage all your TV Boxes, FireSticks, Phones and Tablets from one self-hosted
                or cloud web dashboard with instant live sync.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/12 text-amber-600 dark:text-[#ffb02e] flex items-center justify-center">
                <Tv className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold">TV Box, FireStick &amp; NVIDIA Shield Native</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Designed for 10-foot television remotes with voice channel search, 1.5x audio volume boost, live sports match center,
                and auto-launch on device boot.
              </p>
            </div>
          </div>

          {/* Interactive Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] shadow-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0e1117] text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4 font-semibold">Feature &amp; Capability</th>
                  <th className="px-5 py-4 font-bold text-amber-600 dark:text-[#ffb02e] bg-amber-500/10 dark:bg-amber-500/15">
                    CBR TV (Player + Panel)
                  </th>
                  <th className="px-5 py-4 font-semibold">Standard Standalone Players</th>
                  <th className="px-5 py-4 font-semibold">Generic M3U Players</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className={row.highlight ? 'bg-amber-500/[0.02] dark:bg-amber-500/[0.04]' : ''}>
                    <td className="px-5 py-4 font-medium align-middle">
                      <p className="text-slate-900 dark:text-white font-semibold">{row.feature}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{row.category}</p>
                    </td>
                    <td className="px-5 py-4 align-middle font-medium text-slate-950 dark:text-amber-300 bg-amber-500/10 dark:bg-amber-500/15">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{row.cbr}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 align-middle text-slate-600 dark:text-slate-400">
                      <span>{row.standalone}</span>
                    </td>
                    <td className="px-5 py-4 align-middle text-slate-500 dark:text-slate-400">
                      <span>{row.generic}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl border border-dashed border-amber-500/60 bg-amber-500/5">
            <div className="space-y-1 text-center sm:text-left">
              <p className="font-bold text-slate-900 dark:text-white">Ready to test the most stable IPTV player and control panel?</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Request our live demo package to test the APK on your FireStick or Android TV Box alongside the web dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact?topic=demo')}
              className="px-5 py-2.5 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm whitespace-nowrap cursor-pointer transition-transform hover:-translate-y-px"
            >
              Get Free Demo
            </button>
          </div>
        </div>
      </section>

      {/* Control Panel Explorer */}
      <section id="panel" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              The control panel
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Run every device from one dashboard
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              A fast, self-hosted web panel. Every install of your app appears automatically; from there you can approve,
              group, configure, message and re-route customers – and changes reach their TV within minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div
              role="tablist"
              aria-label="Control panel screens"
              className="lg:col-span-4 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
            >
              {PANEL_SCREENS.map((screen, idx) => {
                const selected = idx === activePanelIdx;
                return (
                  <button
                    key={screen.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActivePanelIdx(idx)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-white dark:bg-[#141820] border-amber-500 text-slate-950 dark:text-white'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-[#141820]/60'
                    }`}
                  >
                    <p className="text-sm font-bold whitespace-nowrap">{screen.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 hidden lg:block">{screen.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] overflow-hidden shadow-lg">
              <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-[11px]">panel.yourdomain.com/{currentPanel.id}</span>
              </div>

              <ControlPanelMockup screenId={currentPanel.id} />

              <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-xl font-bold">{currentPanel.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{currentPanel.description}</p>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {currentPanel.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Panel Capabilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
            {PANEL_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/12 text-amber-600 dark:text-[#ffb02e] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold mb-1.5">{feat.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>

          {/* 4-Layer Inheritance */}
          <div className="mt-16 space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold text-balance mb-2">
                Settings that cascade – set once, override anywhere
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                Every one of the 39 remote settings follows the same four layers. Each device or group tab shows the
                inherited value and lets you tick an override.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                ['Layer 1', 'Built-in default', 'Sensible factory values', false],
                ['Layer 2', 'Global default', 'Applies to everyone', false],
                ['Layer 3', 'Group', 'Premium, Trial, Family…', false],
                ['Layer 4', 'Single device', 'Always wins', true],
              ].map(([layer, title, desc, highlight]) => (
                <div
                  key={String(layer)}
                  className={`rounded-2xl border p-5 ${
                    highlight
                      ? 'border-amber-500 bg-amber-500/5 dark:bg-amber-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820]'
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                    {layer}
                  </p>
                  <p className="text-base font-bold mt-1">{title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{desc}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5 font-semibold">Setting group</th>
                    <th className="px-5 py-3.5 font-semibold">What you can control remotely</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
                  {SETTINGS_ROWS.map(([group, desc]) => (
                    <tr key={group}>
                      <td className="px-5 py-3.5 font-semibold whitespace-nowrap align-top">{group}</td>
                      <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Panel Hosting & Security Specs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-3">
                <h3 className="text-lg font-bold">Where the panel runs</h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Any small Linux VPS – <b>Docker</b> or plain Node.js 22.5+</span></li>
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span><b>Zero dependencies</b>: built-in SQLite, no database server</span></li>
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Automatic HTTPS with Caddy (example config included)</span></li>
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Your domain, your data – nothing is sent to a third party</span></li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-3">
                <h3 className="text-lg font-bold">Using the panel</h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Responsive: Desktop, Tablet and Phone, light and dark</span></li>
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Works in Chrome, Edge, Firefox and Safari</span></li>
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Signed HttpOnly session cookie, scrypt-hashed password, strict CSP</span></li>
                  <li className="flex gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Only a hash of each device token is stored; passwords are masked</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-y border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              Choose your setup
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-3">
              Try it first, then pick how you want to run it
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Ask for a demo app and a demo panel login before you buy. Then choose a panel we host for you, or host it
              yourself.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">Step 1</p>
                <h3 className="text-2xl font-bold">Try the demo</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  See the real player and the real control panel working together.
                </p>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Demo app (APK) for Android TV, TV Box, Phone or Tablet</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Demo panel login with your own test devices</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Push settings, messages and playlists live</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Time-limited, nothing to install on a server</span></li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact?topic=demo')}
                className="w-full py-3 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm cursor-pointer"
              >
                Request a demo
              </button>
            </div>

            <div className="rounded-2xl border-2 border-amber-500 bg-[#f8f9fb] dark:bg-[#141820] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                  Ready to go
                </p>
                <h3 className="text-2xl font-bold">Hosted panel + your custom app</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  We run the control panel for you. You just manage your customers.
                </p>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Control panel hosted on your own address</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Custom CBR TV app with your name, icon &amp; colours</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Pre-connected to your panel, ready to ship</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Updates and backups handled for you</span></li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact?topic=hosted')}
                className="w-full py-3 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm cursor-pointer"
              >
                Ask for a quote
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#141820] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-[#ffb02e]">
                  Full ownership
                </p>
                <h3 className="text-2xl font-bold">Self-host the panel</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Run the panel on your own server and keep everything in your hands.
                </p>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Docker package + step-by-step install guide</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Runs on an entry-level VPS, your data stays with you</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Custom CBR TV app connected to your panel</span></li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Help with first install if you need it</span></li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact?topic=self')}
                className="w-full py-3 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm cursor-pointer"
              >
                Ask for a quote
              </button>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-amber-500/70 bg-[#f8f9fb] dark:bg-[#141820] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg">Not sure which one?</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Start with the demo. You can move to hosted or self-hosted afterwards.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact?topic=demo')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 font-semibold text-sm whitespace-nowrap cursor-pointer"
            >
              Request a demo
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              From install to full control in four steps
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['01', 'Install the app', 'Your customer installs your branded CBR TV on their TV Box, FireStick, Phone or Tablet.'],
              ['02', 'Device appears', 'It registers with your panel automatically and is named after the login it uses.'],
              ['03', 'Assign & configure', 'Put it in a group, give it a playlist, set an expiry date, order categories and pick settings.'],
              ['04', 'Keep control', 'Send commands and messages, update the TV guide, change logins or block access any time.'],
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

      {/* SEO Knowledge Hub & Quick Search Links */}
      <section id="seo-topics" className="py-16 sm:py-20 bg-[#f8f9fb] dark:bg-[#11151d] border-t border-slate-200 dark:border-slate-800/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              SEO Knowledge Hub &amp; Topics
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-balance mb-2">
              Everything You Need for IPTV Streaming, Playlist Editing &amp; Control
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Quick links to high-performance IPTV guides, hardware compatibility, remote management, and playlist curation tools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-[#ffb02e]">
                <Tv className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">IPTV Player &amp; Hardware</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#player')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Best IPTV Player for Android TV
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#devices')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Most Stable Player for FireStick 4K
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#devices')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • NVIDIA Shield TV 4K/8K Decoding
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#player')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • M3U &amp; M3U8 Universal Stream Player
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#player')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Xtream Codes API Compatible Player
                  </button>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-[#ffb02e]">
                <Sliders className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Control Panel &amp; Fleet Management</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#stability-comparison')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Stability &amp; Architecture Benchmark
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#panel')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • IPTV Player with Remote Control Panel
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#panel')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Multi-Device Cloud Synchronization
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#panel')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Remote Expiry &amp; Parental PIN Lock
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact?topic=hosted')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Custom Branded White-Label IPTV App
                  </button>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-[#ffb02e]">
                <Wand2 className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">IPTV Playlist &amp; EPG Editor</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/editor')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Best Online IPTV Editor for M3U
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/editor')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • XMLTV EPG Editor &amp; Manager
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/editor')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • TMDB Movie &amp; Series Metadata Editor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/editor')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Real-Time Live Stream Health Checker
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/editor')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • PPV Smart AED Live Kick-Off Guide
                  </button>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-[#ffb02e]">
                <Trophy className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Sports &amp; Audio Features</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#screens')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Dedicated Sports Match Center
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#player')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • 1.5x Audio Volume Amplification Boost
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#player')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Voice Remote Channel Jump
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/#screens')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Interactive 10-Foot Leanback EPG
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact?topic=demo')}
                    className="hover:text-amber-500 text-left transition-colors cursor-pointer"
                  >
                    • Request Free IPTV Player &amp; Panel Demo
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-24 bg-white dark:bg-[#0e1117] border-t border-slate-200 dark:border-slate-800/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#ffb02e] mb-2">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Questions, answered</h2>
          </div>
          <FaqAccordion items={HOME_FAQS} />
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
              Ready to run your own IPTV player and control panel?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Tell us what you need – your brand, your devices, how many customers – and we will set up your app and your
              panel.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact?topic=demo')}
                className="px-6 py-3 rounded-xl bg-[#ffb02e] hover:bg-[#ffbe52] text-[#1a1200] font-semibold text-sm cursor-pointer"
              >
                Request a demo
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
                Swiss / Discord
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enlarged Player Screen Lightbox */}
      {modalScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Player screen enlarged view"
          onClick={() => setModalScreen(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl border-4 border-slate-700 bg-black overflow-hidden shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setModalScreen(null)}
              aria-label="Close enlarged preview"
              className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-black/75 text-white hover:bg-amber-500 hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {modalScreen === 'home' && <TvHomePreview />}
            {modalScreen === 'guide' && <TvGuidePreview />}
            {modalScreen === 'osd' && <TvPlayerOsdPreview />}
            {modalScreen === 'match' && <TvMatchCenterPreview />}
          </div>
        </div>
      )}
    </div>
  );
}
