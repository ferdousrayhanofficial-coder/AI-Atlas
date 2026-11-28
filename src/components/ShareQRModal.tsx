import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, Share2, X } from 'lucide-react';
import type { Language } from '../data/types';

export const PUBLIC_STUDIO_URL =
  'https://ais-pre-yzfp4vkehr2mbpjhiu44y4-775482993138.asia-southeast1.run.app';

function resolveLiveBaseUrl(): string {
  if (typeof window === 'undefined') return PUBLIC_STUDIO_URL;
  const origin = window.location.origin.replace(/\/+$/, '');
  if (
    origin.includes('localhost') ||
    origin.includes('127.0.0.1') ||
    origin.includes('ais-dev-')
  ) {
    return PUBLIC_STUDIO_URL;
  }
  return origin;
}

interface ShareQRModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareQRModal({ lang, isOpen, onClose }: ShareQRModalProps) {
  const [scope, setScope] = useState<'main' | 'current'>('main');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const liveBaseUrl = resolveLiveBaseUrl();
  const currentPath =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/admin'
      ? window.location.pathname
      : '';

  const targetUrl =
    scope === 'current' && currentPath
      ? `${liveBaseUrl}${currentPath}`
      : liveBaseUrl;

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#070A0D',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [isOpen, targetUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = targetUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Rayhan AI Studio',
          text:
            lang === 'bn'
              ? 'Rayhan AI Studio — সেরা AI টুলস ডিরেক্টরি, PDF গাইড ও প্রম্পট লাইব্রেরি'
              : 'Rayhan AI Studio — AI Tools Directory, PDF Guides & Prompt Library',
          url: targetUrl,
        });
      } catch {
        // User cancelled share sheet
      }
    } else {
      await handleCopy();
    }
  };

  const handleDownloadQrCard = async () => {
    if (!qrDataUrl) return;
    try {
      const canvas = document.createElement('canvas');
      const W = 900;
      const H = 1120;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Obsidian brand background
      ctx.fillStyle = '#070A0D';
      ctx.fillRect(0, 0, W, H);

      // Subtle gold accent top bar
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(0, 0, W, 14);

      // Brand header text
      ctx.fillStyle = '#F59E0B';
      ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Rayhan AI Studio', W / 2, 108);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('AI Tools Directory · PDF Guides · Prompts', W / 2, 152);

      // White card behind QR code
      const cardX = 130;
      const cardY = 200;
      const cardSize = 640;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardSize, cardSize, 32);
      ctx.fill();

      // Draw crisp QR image
      const qrImg = new Image();
      qrImg.src = qrDataUrl;
      await new Promise<void>((resolve, reject) => {
        qrImg.onload = () => resolve();
        qrImg.onerror = () => reject(new Error('QR image load failed'));
      });
      ctx.drawImage(qrImg, cardX + 24, cardY + 24, cardSize - 48, cardSize - 48);

      // Bottom scan call-to-action
      ctx.fillStyle = '#14B8A6';
      ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SCAN QR TO OPEN WEBSITE', W / 2, 920);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 20px "IBM Plex Mono", monospace';
      ctx.fillText(
        targetUrl.replace(/^https?:\/\//, '').slice(0, 56),
        W / 2,
        968
      );

      ctx.fillStyle = '#64748B';
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Created by Ferdous Rayhan', W / 2, 1045);

      const link = document.createElement('a');
      link.download = 'rayhan-ai-studio-qr.png';
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback: download raw QR PNG directly
      const link = document.createElement('a');
      link.download = 'rayhan-ai-studio-qr.png';
      link.href = qrDataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-qr-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 shadow-2xl p-5 sm:p-6 space-y-4 text-left max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <QrCode className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="share-qr-modal-title"
                className="text-base font-extrabold text-slate-950 dark:text-white"
              >
                {lang === 'bn'
                  ? 'Rayhan AI Studio — QR কোড ও লিংক'
                  : 'Rayhan AI Studio — QR Code & URL'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'ক্যামেরা দিয়ে স্ক্যান করলেই সরাসরি ওয়েবসাইট খুলে যাবে'
                  : 'Scan with any phone camera to open instantly'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR modal"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toggle between Main Website URL & Current Sub-page URL */}
        {currentPath && (
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setScope('main')}
              className={`py-1.5 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                scope === 'main'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lang === 'bn' ? 'মূল ওয়েবসাইট' : 'Main Website'}
            </button>
            <button
              type="button"
              onClick={() => setScope('current')}
              className={`py-1.5 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                scope === 'current'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lang === 'bn' ? 'বর্তমান পেজ' : 'Current Page'}
            </button>
          </div>
        )}

        {/* Crisp Scannable QR Code Card */}
        <div className="rounded-2xl bg-[#070A0D] p-5 flex flex-col items-center justify-center gap-3 border border-amber-500/30">
          <div className="p-3 rounded-2xl bg-white shadow-lg">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Rayhan AI Studio QR Code"
                className="w-48 h-48 sm:w-52 sm:h-52 object-contain block"
              />
            ) : (
              <div className="w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center text-xs text-slate-400">
                Generating QR…
              </div>
            )}
          </div>
          <p className="text-xs font-extrabold tracking-wide text-amber-400">
            Rayhan AI Studio
          </p>
        </div>

        {/* Direct Shareable URL Box */}
        <div className="rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10 p-3 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            {lang === 'bn' ? 'সরাসরি ওয়েবসাইট ইউআরএল (URL)' : 'Direct Website URL'}
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs font-mono text-slate-800 dark:text-slate-200 truncate select-all">
              {targetUrl}
            </code>
            <button
              type="button"
              onClick={handleCopy}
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

        {/* Primary Action Buttons: Download QR PNG + Share */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleDownloadQrCard}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold bg-teal-700 hover:bg-teal-600 text-white transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{lang === 'bn' ? 'QR ডাউনলোড (PNG)' : 'Download QR (PNG)'}</span>
          </button>
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border border-stone-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:border-amber-500 transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>{lang === 'bn' ? 'লিংক শেয়ার করুন' : 'Share Link'}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
