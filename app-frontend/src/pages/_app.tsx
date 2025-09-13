
import '../styles/globals.css';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <header className="flex items-center justify-between py-2">
          <h1 className="text-2xl font-bold">DealLens</h1>
          <nav className="flex items-center gap-4 text-sm">
            <a className="underline" href="/upload">Upload</a>
            <a className="underline" href="/analysis/demo">Sample</a>
          </nav>
        </header>
        <Component {...pageProps} />
      </div>
    </div>
  );
}
