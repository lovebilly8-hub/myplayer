import { ArrowLeft } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

export default function NotFoundPage() {
  const { navigate } = useRouter();

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16">
      <div className="text-center space-y-4 max-w-md">
        <p className="text-sm font-mono font-semibold text-amber-600 dark:text-[#ffb02e]">404</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Page not found</h1>
        <p className="text-slate-600 dark:text-slate-400">
          This page does not exist or has moved. Choose one of the main sections below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ffb02e] text-[#1a1200] font-semibold text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            IPTV player &amp; control panel
          </button>
          <button
            type="button"
            onClick={() => navigate('/editor')}
            className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-amber-500 font-semibold text-sm cursor-pointer"
          >
            IPTV editor
          </button>
        </div>
      </div>
    </div>
  );
}
