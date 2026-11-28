import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Download, Share, Smartphone, X } from 'lucide-react';
import type { Language } from '../data/types';
import { usePWAInstall } from '../hooks/usePWAInstall';

const FALLBACK_PUBLIC_APP_URL =
  'https://ais-pre-yzfp4vkehr2mbpjhiu44y4-775482993138.asia-southeast1.run.app';

function resolvePublicAppUrl(): string {
  if (typeof window === 'undefined') return FALLBACK_PUBLIC_APP_URL;
  const origin = window.location.origin.replace(/\/+$/, '');
  if (
    origin.includes('localhost') ||
    origin.includes('127.0.0.1') ||
    origin.includes('ais-dev-')
  ) {
    return FALLBACK_PUBLIC_APP_URL;
  }
  return origin;
}

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'header' | 'drawer' | 'footer';
  onAfterAction?: () => void;
}

export function PWAInstallButton({
  lang,
  variant = 'footer',
  onAfterAction,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const PUBLIC_APP_URL = resolvePublicAppUrl();

  useEffect(() => {
    if (!guideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideOpen]);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      onAfterAction?.();
      return;
    }
    setGuideOpen(true);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_APP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy for restricted browsers
      const input = document.createElement('input');
      input.value = PUBLIC_APP_URL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      {variant === 'drawer' ? (
        <button
          type="button"
          onClick={handleClick}
          className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl text-sm font-extrabold bg-teal-700 hover:bg-teal-600 text-white shadow-sm transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'bn' ? 'ফোনে অ্যাপ ইনস্টল করুন' : 'Install App on Phone'}
          </span>
        </button>
      ) : variant === 'footer' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-teal-700/25 hover:bg-teal-700/40 text-teal-300 border border-teal-500/35 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>
            {lang === 'bn' ? 'ফোনে অ্যাপ ইনস্টল করুন' : 'Install App on Phone'}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          aria-label={lang === 'bn' ? 'ফোনে অ্যাপ ইনস্টল করুন' : 'Install App'}
          title={lang === 'bn' ? 'ফোনে অ্যাপ ইনস্টল করুন' : 'Install App'}
          className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs font-bold bg-teal-900/10 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300 border border-teal-700/25 dark:border-teal-500/30 hover:bg-teal-900/15 dark:hover:bg-teal-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
          <span className="hidden xl:inline">
            {lang === 'bn' ? 'অ্যাপ ইনস্টল' : 'Install App'}
          </span>
        </button>
      )}

      {guideOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-modal-title"
            onClick={() => setGuideOpen(false)}
          >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 shadow-2xl p-5 sm:p-6 space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl overflow-hidden bg-[#070A0D] ring-1 ring-amber-400/60 shrink-0">
                  <img
                    src="/pwa-192x192.png"
                    alt="Rayhan AI Studio"
                    className="w-full h-full object-cover"
                  />
                </span>
                <div>
                  <h2
                    id="pwa-install-modal-title"
                    className="text-base font-extrabold text-slate-950 dark:text-white"
                  >
                    {lang === 'bn'
                      ? 'ফোনে Rayhan AI Studio ইনস্টল করুন'
                      : 'Install Rayhan AI Studio'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'হোম স্ক্রিনে অ্যাপের মতো ব্যবহার করুন (Android & iPhone)'
                      : 'Add to your home screen like a native app'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Public App Link Copy Box */}
            <div className="rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10 p-3 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {lang === 'bn' ? 'অ্যাপের সরাসরি লিংক' : 'Direct App Link'}
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs font-mono text-slate-700 dark:text-slate-200 truncate select-all">
                  {PUBLIC_APP_URL}
                </code>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'কপি' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Step-by-step Platform Guides */}
            <div className="space-y-3 text-xs sm:text-sm">
              {!isIOS && (
                <div className="rounded-xl border border-stone-200 dark:border-white/10 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-amber-400">
                    <Smartphone className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>{lang === 'bn' ? 'Android (Google Chrome)' : 'Android (Google Chrome)'}</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <li>
                      {lang === 'bn'
                        ? 'উপরের লিংকটি ফোনের Chrome ব্রাউজারে খুলুন।'
                        : 'Open the link above in Chrome on your phone.'}
                    </li>
                    <li>
                      {lang === 'bn'
                        ? 'উপরে ডানদিকের ⋮ মেনুতে ট্যাপ করে "Install app" বা "Add to Home screen" সিলেক্ট করুন।'
                        : 'Tap the ⋮ menu in the top right and choose "Install app" or "Add to Home screen".'}
                    </li>
                  </ol>
                </div>
              )}

              <div className="rounded-xl border border-stone-200 dark:border-white/10 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-amber-400">
                  <Share className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>{lang === 'bn' ? 'iPhone / iPad (Safari)' : 'iPhone / iPad (Safari)'}</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                  <li>
                    {lang === 'bn'
                      ? 'উপরের লিংকটি Safari ব্রাউজারে খুলুন।'
                      : 'Open the link above in Safari.'}
                  </li>
                  <li>
                    {lang === 'bn'
                      ? 'নিচের Share (↑) বাটনে ট্যাপ করে "Add to Home Screen" সিলেক্ট করুন।'
                      : 'Tap the Share (↑) button and select "Add to Home Screen".'}
                  </li>
                </ol>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full py-2.5 rounded-xl text-sm font-bold bg-slate-900 dark:bg-white/10 hover:bg-slate-800 dark:hover:bg-white/15 text-white transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'বুঝেছি' : 'Got it'}
            </button>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
