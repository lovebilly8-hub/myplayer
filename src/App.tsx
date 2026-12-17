import { Suspense, lazy } from 'react';
import { Layout } from './components/Layout';
import { RouterProvider, useRouter } from './context/RouterContext';
import HomePage from './pages/HomePage';

const EditorPage = lazy(() => import('./pages/EditorPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteView() {
  const { page } = useRouter();

  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-24 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading…
        </div>
      }
    >
      {page === 'home' && <HomePage />}
      {page === 'editor' && <EditorPage />}
      {page === 'contact' && <ContactPage />}
      {page === '404' && <NotFoundPage />}
    </Suspense>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <RouteView />
      </Layout>
    </RouterProvider>
  );
}
