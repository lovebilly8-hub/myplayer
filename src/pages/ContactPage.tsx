import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { CONTACT } from '../config/contact';
import { useRouter } from '../context/RouterContext';

type TopicKey = 'demo' | 'hosted' | 'self' | 'editor' | 'general';

const TOPICS: { key: TopicKey; label: string; template: string }[] = [
  {
    key: 'demo',
    label: 'Demo app + demo panel',
    template: 'Hello CBR TV, I would like a demo app (APK) and a demo panel login to try before buying.',
  },
  {
    key: 'hosted',
    label: 'Hosted panel + custom app – quote',
    template:
      'Hello CBR TV, I am interested in the hosted control panel with my own custom app. Please send details and pricing.',
  },
  {
    key: 'self',
    label: 'Self-hosted panel + custom app – quote',
    template:
      'Hello CBR TV, I am interested in self-hosting the control panel with my own custom app. Please send details and pricing.',
  },
  {
    key: 'editor',
    label: 'IPTV Editor demo',
    template: 'Hello CBR TV, I would like a demo of the CBR TV Editor (playlist, EPG and AI tools). Please send details.',
  },
  {
    key: 'general',
    label: 'Just a question',
    template: 'Hello CBR TV, I would like to know more about the IPTV player, control panel and editor.',
  },
];

const DEVICE_OPTIONS = ['Android TV', 'Fire TV / FireStick', 'Phones & Tablets', 'Windows', 'Mac', 'Linux'];

export default function ContactPage() {
  const { search, navigate } = useRouter();

  const initialTopic = useMemo<TopicKey>(() => {
    const param = new URLSearchParams(search).get('topic') as TopicKey | null;
    return TOPICS.some((t) => t.key === param) ? (param as TopicKey) : 'demo';
  }, [search]);

  const [topic, setTopic] = useState<TopicKey>(initialTopic);
  const [name, setName] = useState('');
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [edited, setEdited] = useState(false);
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setTopic(initialTopic);
    setEdited(false);
  }, [initialTopic]);

  const builtMessage = useMemo(() => {
    const base = TOPICS.find((t) => t.key === topic)?.template ?? TOPICS[0].template;
    let text = base;
    if (name.trim()) text += `\nMy name: ${name.trim()}`;
    if (selectedDevices.length > 0) text += `\nMy devices: ${selectedDevices.join(', ')}`;
    return text;
  }, [topic, name, selectedDevices]);

  useEffect(() => {
    if (!edited) {
      setMessage(builtMessage);
    }
  }, [builtMessage, edited]);

  const showToast = (text: string) => {
    setToast(text);
    window.setTimeout(() => {
      setToast((prev) => (prev === text ? null : prev));
    }, 3500);
  };

  const toggleDevice = (dev: string) => {
    setSelectedDevices((prev) => (prev.includes(dev) ? prev.filter((d) => d !== dev) : [...prev, dev]));
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      return true;
    } catch {
      return false;
    }
  };

  const handleCopyClick = async () => {
    const ok = await copyMessage();
    showToast(ok ? 'Message copied to clipboard' : 'Select the message text and copy it');
  };

  const handleChannelOpen = async (channelName: string, url: string) => {
    const ok = await copyMessage();
    showToast(
      ok
        ? `Message copied – paste it in the ${channelName} chat`
        : `Opening ${channelName} – write or paste your message`
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const whatsappUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-4">
          <p className="text-xs sm:text-sm font-medium text-amber-600 dark:text-[#ffb02e]">
            Demo · Quote · Questions
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-balance">
            Try it first.{' '}
            <span className="bg-gradient-to-r from-[#ffb02e] to-orange-500 bg-clip-text text-transparent">
              Then decide.
            </span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Tell us what you need, pick WhatsApp, Telegram or Discord, and your message is ready to send. No forms, no waiting
            for an email.
          </p>
        </div>

        {/* Step 1 */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#ffb02e] text-[#1a1200] font-bold text-sm inline-flex items-center justify-center shrink-0">
              1
            </span>
            <h2 className="text-lg sm:text-xl font-bold">
              What do you need? <span className="text-sm font-normal text-slate-500 ml-1">choose one</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Topic">
            {TOPICS.map((t) => {
              const active = topic === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTopic(t.key);
                    setEdited(false);
                    window.history.replaceState(null, '', `/contact?topic=${t.key}`);
                  }}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-500/15 border-amber-500 text-slate-950 dark:text-white'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f131a] text-slate-700 dark:text-slate-300 hover:border-amber-500/60'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#ffb02e] text-[#1a1200] font-bold text-sm inline-flex items-center justify-center shrink-0">
              2
            </span>
            <h2 className="text-lg sm:text-xl font-bold">
              A few details <span className="text-sm font-normal text-slate-500 ml-1">optional</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f131a] text-sm focus:outline-2 focus:outline-amber-500"
              />
            </div>

            <div>
              <span className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                Which devices will you use?
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Devices">
                {DEVICE_OPTIONS.map((dev) => {
                  const active = selectedDevices.includes(dev);
                  return (
                    <button
                      key={dev}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleDevice(dev)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-amber-500/15 border-amber-500 text-slate-950 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f131a] text-slate-600 dark:text-slate-300 hover:border-amber-500/60'
                      }`}
                    >
                      {dev}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="contact-msg" className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              Your message <span className="font-normal text-slate-500">(you can edit it)</span>
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setEdited(true);
              }}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f131a] text-sm leading-relaxed focus:outline-2 focus:outline-amber-500"
            />
            <div className="mt-2.5">
              <button
                type="button"
                onClick={handleCopyClick}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 text-xs font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy message
              </button>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#ffb02e] text-[#1a1200] font-bold text-sm inline-flex items-center justify-center shrink-0">
              3
            </span>
            <h2 className="text-lg sm:text-xl font-bold">
              Send it where you like <span className="text-sm font-normal text-slate-500 ml-1">one click</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] hover:border-amber-500 p-6 flex flex-col gap-3 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold">WhatsApp</p>
                <p className="text-sm font-mono text-slate-700 dark:text-slate-300">{CONTACT.phone}</p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Opens WhatsApp with your message already written.
              </p>
              <span className="mt-auto text-sm font-semibold text-amber-600 dark:text-[#ffb02e]">
                Message on WhatsApp →
              </span>
            </a>

            <button
              type="button"
              onClick={() => handleChannelOpen('Telegram', CONTACT.telegram)}
              className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] hover:border-amber-500 p-6 flex flex-col gap-3 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold">Telegram</p>
                <p className="text-sm font-mono text-slate-700 dark:text-slate-300">{CONTACT.phone}</p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                We copy your message, then open the chat – just paste it.
              </p>
              <span className="mt-auto text-sm font-semibold text-amber-600 dark:text-[#ffb02e]">
                Message on Telegram →
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleChannelOpen('Discord', CONTACT.discord)}
              className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] hover:border-amber-500 p-6 flex flex-col gap-3 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold">
                D
              </div>
              <div>
                <p className="text-lg font-bold">Discord</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">Join our server</p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                We copy your message, then open the invite – paste it in the chat.
              </p>
              <span className="mt-auto text-sm font-semibold text-amber-600 dark:text-[#ffb02e]">
                Open Discord →
              </span>
            </button>
          </div>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
          {[
            ['01', 'You message us', 'Tell us what you need and which devices you use.'],
            ['02', 'We set up your demo', 'You get a demo app and a demo panel login, or a quote.'],
            ['03', 'You test it', 'Install the app, open the panel and watch them work together.'],
            ['04', 'You decide', 'Hosted by us or self-hosted, with your own custom app.'],
          ].map(([n, title, desc]) => (
            <div
              key={n}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141820] p-5 space-y-2"
            >
              <span className="inline-flex w-7 h-7 rounded-full bg-[#ffb02e] text-[#1a1200] font-bold text-xs items-center justify-center tabular-nums">
                {n}
              </span>
              <h3 className="font-bold text-base">{title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{desc}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          Prefer to read first? See the{' '}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-amber-600 dark:text-[#ffb02e] font-semibold hover:underline cursor-pointer"
          >
            IPTV player and control panel
          </button>{' '}
          or the{' '}
          <button
            type="button"
            onClick={() => navigate('/editor')}
            className="text-amber-600 dark:text-[#ffb02e] font-semibold hover:underline cursor-pointer"
          >
            IPTV editor
          </button>
          .
        </p>
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 text-white border border-amber-500 shadow-xl flex items-center gap-2 text-sm"
        >
          <Check className="w-4 h-4 text-[#ffb02e] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
