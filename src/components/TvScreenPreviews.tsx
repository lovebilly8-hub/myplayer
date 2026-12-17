import { ASSETS } from '../config/contact';

function TvTopBar({ active }: { active: string }) {
  const tabs = ['Home', 'Live TV', 'Movies', 'Series', 'Guide', 'Favourites'];
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 text-[11px] sm:text-xs text-slate-400 border-b border-white/5">
      <div className="flex items-center gap-2 text-white font-bold shrink-0">
        <img src={ASSETS.icon} alt="" width={20} height={20} className="w-5 h-5 rounded" />
        <span>CBR TV</span>
      </div>
      <div className="flex items-center gap-3 overflow-hidden">
        {tabs.map((tab) => (
          <span
            key={tab}
            className={`whitespace-nowrap pb-0.5 ${
              tab === active ? 'text-[#ffb02e] border-b-2 border-[#ffb02e] font-semibold' : ''
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <span className="ml-auto tabular-nums text-slate-400 shrink-0">20:45</span>
    </div>
  );
}

export function TvHomePreview() {
  const continueItems = [
    { title: 'BBC One', grad: 'from-rose-900 to-amber-500', focus: true },
    { title: 'Sky Cinema', grad: 'from-blue-900 to-cyan-500', focus: false },
    { title: 'Documentary S2E4', grad: 'from-indigo-900 to-pink-500', focus: false },
    { title: 'Kids Zone', grad: 'from-emerald-900 to-lime-500', focus: false },
  ];
  const movieItems = [
    { title: 'Action', grad: 'from-slate-800 to-sky-600' },
    { title: 'Comedy', grad: 'from-orange-900 to-rose-500' },
    { title: 'Drama', grad: 'from-rose-900 to-amber-500' },
    { title: 'Sci-Fi', grad: 'from-blue-950 to-cyan-500' },
  ];

  return (
    <div className="w-full aspect-video bg-gradient-to-br from-[#0e1118] to-[#151a24] text-white flex flex-col justify-between select-none overflow-hidden">
      <TvTopBar active="Home" />
      <div className="p-3 sm:p-4 space-y-3 flex-1 flex flex-col justify-between">
        <div className="rounded-xl bg-gradient-to-r from-black/85 via-rose-950/80 to-amber-600/70 p-3 sm:p-4 flex flex-col justify-end min-h-[78px] sm:min-h-[96px] border border-white/10">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#ffb02e]">
            Welcome to CBR TV
          </span>
          <p className="text-sm sm:text-base font-bold leading-tight mt-0.5">Premier League Night</p>
          <p className="text-[11px] text-slate-300">Live now · Sports 1 · 20:45</p>
        </div>

        <div>
          <p className="text-[11px] font-semibold text-slate-300 mb-1.5">Continue watching</p>
          <div className="grid grid-cols-4 gap-2">
            {continueItems.map((item) => (
              <div
                key={item.title}
                className={`h-12 sm:h-14 rounded-lg bg-gradient-to-br ${item.grad} p-2 flex items-end relative overflow-hidden ${
                  item.focus ? 'ring-2 ring-[#ffb02e] ring-offset-1 ring-offset-[#12161f]' : ''
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="relative text-[10px] font-semibold truncate">{item.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold text-slate-300 mb-1.5">Movies</p>
          <div className="grid grid-cols-4 gap-2">
            {movieItems.map((item) => (
              <div
                key={item.title}
                className={`h-14 sm:h-16 rounded-lg bg-gradient-to-br ${item.grad} p-2 flex items-end relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="relative text-[10px] font-semibold truncate">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TvGuidePreview() {
  const rows = [
    {
      ch: '1 · BBC One',
      progs: [
        { name: 'News at Ten', now: true, span: 'col-span-2' },
        { name: 'Match of the Day', now: false, span: 'col-span-3' },
      ],
    },
    {
      ch: '2 · Sky Sports',
      progs: [
        { name: 'Premier League Live', now: true, span: 'col-span-4' },
        { name: 'Post-match', now: false, span: 'col-span-1' },
      ],
    },
    {
      ch: '3 · Sky Cinema',
      progs: [
        { name: 'Action Feature', now: true, span: 'col-span-3' },
        { name: 'Late Show', now: false, span: 'col-span-2' },
      ],
    },
    {
      ch: '4 · Kids',
      progs: [
        { name: 'Cartoons', now: true, span: 'col-span-2' },
        { name: 'Bedtime Stories', now: false, span: 'col-span-3' },
      ],
    },
  ];

  return (
    <div className="w-full aspect-video bg-gradient-to-br from-[#0e1118] to-[#151a24] text-white flex flex-col select-none overflow-hidden">
      <TvTopBar active="Guide" />
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Today · 20:00 – 23:00</span>
          <span className="tabular-nums">XMLTV + Panel EPG</span>
        </div>
        <div className="space-y-1.5 mt-2">
          {rows.map((row) => (
            <div key={row.ch} className="grid grid-cols-7 gap-1.5 items-stretch">
              <div className="col-span-2 bg-[#1c212c] rounded-md px-2.5 py-2 text-[11px] font-semibold truncate flex items-center">
                {row.ch}
              </div>
              <div className="col-span-5 grid grid-cols-5 gap-1.5">
                {row.progs.map((p) => (
                  <div
                    key={p.name}
                    className={`${p.span} rounded-md px-2.5 py-2 text-[11px] truncate flex items-center ${
                      p.now
                        ? 'bg-gradient-to-r from-amber-500/25 to-[#242a38] border border-[#ffb02e] text-white font-medium'
                        : 'bg-[#222836] text-slate-300'
                    }`}
                  >
                    {p.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TvPlayerOsdPreview() {
  const controls = ['Audio: English', 'Subtitles', 'Picture: Fit', 'Sleep timer', 'Mini player', 'Record'];
  return (
    <div className="w-full aspect-video bg-gradient-to-br from-[#0b2447] via-[#19376d] to-[#3f559e] text-white relative flex flex-col justify-between p-4 select-none overflow-hidden">
      <div className="flex items-center justify-between gap-2 bg-black/55 backdrop-blur-sm rounded-lg px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-1.5 py-0.5 rounded bg-red-600 text-[10px] font-bold uppercase shrink-0">
            Live
          </span>
          <span className="text-xs sm:text-sm font-semibold truncate">Premier League Live</span>
          <span className="text-[11px] text-slate-300 hidden sm:inline truncate">
            Sky Sports · 1080p
          </span>
        </div>
        <span className="text-xs tabular-nums text-slate-300 shrink-0">20:45</span>
      </div>

      <div className="bg-black/75 backdrop-blur-sm rounded-xl p-3 space-y-2.5 border border-white/10">
        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <span>Premier League · Matchday 14</span>
          <span className="tabular-nums">ExoPlayer / mpv</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
          <div className="h-full w-2/5 bg-[#ffb02e] rounded-full" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {controls.map((c) => (
            <span
              key={c}
              className={`px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium ${
                c === 'Record' ? 'bg-red-600/90 text-white' : 'bg-white/12 text-slate-100'
              }`}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TvMatchCenterPreview() {
  const matches = [
    { home: 'Arsenal', away: 'Chelsea', league: 'Premier League', score: '2 – 1', status: "67'", live: true },
    { home: 'Real Madrid', away: 'Sevilla', league: 'LaLiga', score: '0 – 0', status: "12'", live: true },
    { home: 'Inter', away: 'Milan', league: 'Serie A', score: '21:00', status: 'Kick-off', live: false },
  ];

  return (
    <div className="w-full aspect-video bg-gradient-to-br from-[#0e1118] to-[#151a24] text-white flex flex-col select-none overflow-hidden">
      <TvTopBar active="Home" />
      <div className="p-3 sm:p-4 space-y-2 flex-1 flex flex-col justify-center">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-200">Match Center</span>
          <span className="text-[11px] text-slate-400">No external API key needed</span>
        </div>
        {matches.map((m) => (
          <div
            key={m.home}
            className="grid grid-cols-3 items-center bg-[#1b202b] rounded-lg px-3 py-2 border border-white/5"
          >
            <div>
              <p className="text-xs font-semibold">{m.home}</p>
              <p className="text-[10px] text-slate-400">{m.league}</p>
            </div>
            <div className="text-center">
              <p className="text-sm sm:text-base font-bold tabular-nums text-[#ffb02e]">{m.score}</p>
              <p className={`text-[10px] tabular-nums ${m.live ? 'text-red-400 font-semibold' : 'text-slate-400'}`}>
                {m.status}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold">{m.away}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhonePlayerPreview() {
  return (
    <div className="w-[228px] mx-auto rounded-[28px] border-[7px] border-slate-800 bg-[#0e1118] text-white overflow-hidden shadow-xl select-none">
      <div className="px-4 py-3 flex items-center gap-2 border-b border-white/5">
        <img src={ASSETS.icon} alt="" width={20} height={20} className="w-5 h-5 rounded" />
        <span className="text-xs font-bold">CBR TV</span>
        <span className="ml-auto text-[10px] text-slate-400 tabular-nums">20:45</span>
      </div>
      <div className="p-3 space-y-3">
        <div className="h-24 rounded-xl bg-gradient-to-br from-rose-900 to-amber-500 p-3 flex items-end relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <span className="relative text-xs font-semibold">Premier League Live</span>
        </div>
        <div>
          <p className="text-[10px] font-semibold text-slate-300 mb-1.5">Continue watching</p>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-14 rounded-lg bg-gradient-to-br from-blue-900 to-cyan-500" />
            <div className="h-14 rounded-lg bg-gradient-to-br from-indigo-900 to-pink-500" />
            <div className="h-14 rounded-lg bg-gradient-to-br from-emerald-900 to-lime-500" />
          </div>
        </div>
        <div>
          <p className="text-[10px] font-semibold text-slate-300 mb-1.5">Movies</p>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-16 rounded-lg bg-gradient-to-br from-slate-800 to-sky-600" />
            <div className="h-16 rounded-lg bg-gradient-to-br from-orange-900 to-rose-500" />
            <div className="h-16 rounded-lg bg-gradient-to-br from-rose-900 to-amber-500" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 text-center py-2.5 bg-[#121620] border-t border-white/10 text-[10px] text-slate-400">
        <span className="text-[#ffb02e] font-semibold">Home</span>
        <span>Live</span>
        <span>Movies</span>
        <span>Series</span>
        <span>Guide</span>
      </div>
    </div>
  );
}
