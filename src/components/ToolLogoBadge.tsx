import { useState } from 'react';
import {
  Code2,
  Coins,
  FileSpreadsheet,
  Film,
  GraduationCap,
  Image,
  Megaphone,
  MessageSquare,
  Music,
  Palette,
  Scissors,
  Sparkles,
} from 'lucide-react';

interface ToolLogoBadgeProps {
  name: string;
  domain: string;
  brandColor: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: { box: 'w-9 h-9 rounded-xl', img: 'w-5 h-5', text: 'text-xs' },
  md: { box: 'w-11 h-11 rounded-2xl', img: 'w-6 h-6', text: 'text-sm' },
  lg: { box: 'w-14 h-14 rounded-2xl', img: 'w-8 h-8', text: 'text-base' },
};

function getInitials(name: string): string {
  const words = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function ToolLogoBadge({ name, domain, brandColor, size = 'md' }: ToolLogoBadgeProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dims = SIZE_MAP[size];
  const faviconUrl = domain
    ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`
    : '';

  if (!faviconUrl || imgFailed) {
    return (
      <div
        className={`${dims.box} shrink-0 flex items-center justify-center font-extrabold text-white shadow-sm ${dims.text}`}
        style={{
          background: `linear-gradient(135deg, ${brandColor}, ${brandColor}CC)`,
        }}
        aria-hidden="true"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <div
      className={`${dims.box} shrink-0 flex items-center justify-center bg-white dark:bg-slate-900 border shadow-xs overflow-hidden`}
      style={{ borderColor: `${brandColor}33` }}
    >
      <img
        src={faviconUrl}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${dims.img} object-contain rounded-sm`}
      />
    </div>
  );
}

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'Film':
      return <Film className={className} />;
    case 'MessageSquare':
      return <MessageSquare className={className} />;
    case 'Image':
      return <Image className={className} />;
    case 'Music':
      return <Music className={className} />;
    case 'Scissors':
      return <Scissors className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Megaphone':
      return <Megaphone className={className} />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Coins':
      return <Coins className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
