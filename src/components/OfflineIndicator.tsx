import { WifiOff } from 'lucide-react';
import type { Language } from '../data/types';
import { useOnlineStatus } from '../hooks/usePWAInstall';

interface OfflineIndicatorProps {
  lang: Language;
}

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#070A0D] text-amber-300 border border-amber-500/40 shadow-xl text-xs font-bold whitespace-nowrap"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {lang === 'bn'
          ? 'আপনি এখন অফলাইনে আছেন — সংরক্ষিত ডেটা দেখানো হচ্ছে'
          : 'You are offline — showing cached content'}
      </span>
    </div>
  );
}
