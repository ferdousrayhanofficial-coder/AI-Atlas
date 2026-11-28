import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  ChevronDown,
  FilePlus2,
  Gift,
  Globe,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Plus,
  QrCode,
  Scale,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { STUDIO_AI_TOOLS, STUDIO_CATEGORIES, type StudioCategoryId } from '../data/studioDirectory';
import { FREE_TOOLS_SHOWCASE } from '../data/studioExpansionData';
import type { Language } from '../data/types';
import { APP_PAGES, type AppPageId, type DirectoryViewId } from '../utils/router';
import { PWAInstallButton } from './PWAInstallButton';
import { CategoryIcon } from './ToolLogoBadge';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activePage: AppPageId;
  activeDirectoryView: DirectoryViewId;
  onNavigatePage: (page: AppPageId) => void;
  onNavigateDirectoryView: (view: DirectoryViewId) => void;
  bookmarkCount: number;
  onOpenBookmarks: () => void;
  onOpenChat: () => void;
  onOpenShareQR?: () => void;
  isAdmin?: boolean;
  isSignedIn?: boolean;
  authBusy?: boolean;
  onAdminSignIn?: () => void;
  onSignOut?: () => void;
  onOpenAddPdf?: () => void;
  onOpenAddPrompt?: () => void;
}

export function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activePage,
  activeDirectoryView,
  onNavigatePage,
  onNavigateDirectoryView,
  bookmarkCount,
  onOpenBookmarks,
  onOpenChat,
  onOpenShareQR,
  isAdmin = false,
  isSignedIn = false,
  authBusy = false,
  onAdminSignIn,
  onSignOut,
  onOpenAddPdf,
  onOpenAddPrompt,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopToolsMenuOpen, setDesktopToolsMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const navPages = APP_PAGES.filter((p) => p.id !== 'home');

  const categoryCounts = useMemo(() => {
    const counts = new Map<StudioCategoryId, number>();
    for (const tool of STUDIO_AI_TOOLS) {
      counts.set(tool.category, (counts.get(tool.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  // Close desktop category dropdown on outside click or Escape
  useEffect(() => {
    if (!desktopToolsMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopToolsMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopToolsMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [desktopToolsMenuOpen]);

  const handleGo = (page: AppPageId) => {
    setMobileOpen(false);
    setDesktopToolsMenuOpen(false);
    if (page === 'tools') {
      onNavigateDirectoryView('hub');
    } else {
      onNavigatePage(page);
    }
  };

  const handleGoDirectory = (view: DirectoryViewId) => {
    setMobileOpen(false);
    setDesktopToolsMenuOpen(false);
    onNavigateDirectoryView(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 dark:border-white/10 bg-white/95 dark:bg-[#070A0D]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Clean Brand Lockup */}
        <button
          type="button"
          onClick={() => handleGo('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 rounded-xl cursor-pointer group"
        >
          <span className="w-10 h-10 rounded-xl overflow-hidden bg-[#070A0D] ring-1 ring-amber-400/60 shadow-sm shrink-0 group-hover:scale-105 transition-transform">
            <img
              src="/assets/aistudio/Rayhan_AI_Studio_Emblem_321561a4.png"
              alt="Rayhan AI Studio"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="font-extrabold tracking-tight text-sm sm:text-base text-slate-950 dark:text-amber-400">
            Rayhan AI Studio
          </span>
        </button>

        {/* Zone 2: Clean Navigation Links + Dedicated Category Dropdown */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navPages.map((item) => {
            const isActive = activePage === item.id;

            if (item.id === 'tools') {
              return (
                <div key={item.id} className="relative" ref={dropdownRef}>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleGo('tools')}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      <span>{lang === 'bn' ? item.nav_bn : item.nav_en}</span>
                      {isActive && (
                        <motion.span
                          layoutId="studio-nav-underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 right-0 -bottom-[1px] h-0.5 rounded-full bg-amber-500"
                        />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDesktopToolsMenuOpen((v) => !v)}
                      aria-label={lang === 'bn' ? 'AI বিভাগসমূহ খুলুন' : 'Open AI categories menu'}
                      aria-expanded={desktopToolsMenuOpen}
                      className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          desktopToolsMenuOpen ? 'rotate-180 text-amber-500' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Sleek Desktop Category Pages Dropdown */}
                  <AnimatePresence>
                    {desktopToolsMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 mt-2 w-[540px] rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 shadow-2xl p-4 z-50"
                      >
                        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-stone-200 dark:border-white/10">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                            {lang === 'bn'
                              ? 'কাজ অনুযায়ী আলাদা AI পেজ'
                              : 'Dedicated AI Category Pages'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleGoDirectory('hub')}
                            className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                          >
                            <LayoutGrid className="w-3.5 h-3.5" />
                            <span>{lang === 'bn' ? 'সব বিভাগ হাব' : 'All Hub'}</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {STUDIO_CATEGORIES.map((cat) => {
                            const count = categoryCounts.get(cat.id) ?? 0;
                            const active = activePage === 'tools' && activeDirectoryView === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => handleGoDirectory(cat.id)}
                                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35'
                                    : 'text-slate-700 dark:text-slate-200 hover:bg-[#F7F7F4] dark:hover:bg-white/5 border border-transparent'
                                }`}
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <CategoryIcon
                                    name={cat.icon}
                                    className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0"
                                  />
                                  <span className="truncate">
                                    {lang === 'bn' ? cat.title_bn : cat.title_en}
                                  </span>
                                </span>
                                <span className="font-mono text-[11px] text-slate-400 shrink-0">
                                  {count}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-stone-200 dark:border-white/10 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleGoDirectory('free')}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700/10 dark:bg-teal-950/60 border border-teal-500/30 text-xs font-extrabold text-teal-800 dark:text-teal-300 hover:bg-teal-700/20 cursor-pointer"
                          >
                            <Gift className="w-3.5 h-3.5" />
                            <span>
                              {lang === 'bn'
                                ? `সম্পূর্ণ ফ্রি (${FREE_TOOLS_SHOWCASE.length})`
                                : `Free Tools (${FREE_TOOLS_SHOWCASE.length})`}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleGoDirectory('compare')}
                            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-extrabold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 cursor-pointer"
                          >
                            <Scale className="w-3.5 h-3.5" />
                            <span>{lang === 'bn' ? 'কোন কাজে কোন টুল সেরা' : 'Compare Tools'}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleGo(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <span>{lang === 'bn' ? item.nav_bn : item.nav_en}</span>
                {isActive && (
                  <motion.span
                    layoutId="studio-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-0.5 rounded-full bg-amber-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Utilities, Login/Admin & Primary AI Guide */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isAdmin ? (
            <button
              type="button"
              onClick={() => handleGo('library')}
              title={lang === 'bn' ? 'স্টুডিও আপলোড ও অ্যাডমিন' : 'Studio Upload & Admin'}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-900/10 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300 border border-teal-700/20 dark:border-teal-500/30 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'স্টুডিও' : 'Studio'}</span>
            </button>
          ) : !isSignedIn && onAdminSignIn ? (
            <button
              type="button"
              disabled={authBusy}
              onClick={onAdminSignIn}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 border border-stone-200 dark:border-white/15 hover:border-amber-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{lang === 'bn' ? 'লগইন' : 'Login'}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 border border-stone-200 dark:border-white/15 hover:border-amber-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
            {lang === 'bn' ? 'EN' : 'বাংলা'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="hidden sm:inline-flex p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4.5 h-4.5 text-amber-400" />
            ) : (
              <Moon className="w-4.5 h-4.5 text-slate-700" />
            )}
          </button>

          <PWAInstallButton lang={lang} variant="header" />

          {onOpenShareQR && (
            <button
              type="button"
              onClick={onOpenShareQR}
              aria-label={lang === 'bn' ? 'QR কোড ও শেয়ার লিংক' : 'QR Code & Share URL'}
              title={lang === 'bn' ? 'QR কোড ও শেয়ার লিংক' : 'QR Code & Share URL'}
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <QrCode className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenBookmarks}
            aria-label={lang === 'bn' ? 'বুকমার্ক ও সাম্প্রতিক' : 'Bookmarks & Recent'}
            className="relative p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Bookmark className="w-4.5 h-4.5" />
            {bookmarkCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] font-mono tabular-nums flex items-center justify-center">
                {bookmarkCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{lang === 'bn' ? 'AI গাইড' : 'AI Guide'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-slate-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Drawer with Dedicated AI Category Pages */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden max-h-[82vh] overflow-y-auto border-t border-stone-200 dark:border-white/10 bg-white dark:bg-[#0D1216] px-4 py-4 space-y-2 shadow-xl"
          >
            <div className="space-y-1">
              {APP_PAGES.map((item) => {
                const isActive =
                  activePage === item.id &&
                  (item.id !== 'tools' || activeDirectoryView === 'hub');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleGo(item.id)}
                    className={`flex items-center justify-between w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{lang === 'bn' ? item.nav_bn : item.nav_en}</span>
                  </button>
                );
              })}
            </div>

            {/* Dedicated AI Category Sub-Pages Quick Grid */}
            <div className="pt-2.5 border-t border-stone-200 dark:border-white/10 space-y-2">
              <p className="px-1 text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {lang === 'bn' ? 'আলাদা AI বিভাগসমূহ' : 'Dedicated AI Categories'}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {STUDIO_CATEGORIES.map((cat) => {
                  const count = categoryCounts.get(cat.id) ?? 0;
                  const active = activePage === 'tools' && activeDirectoryView === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleGoDirectory(cat.id)}
                      className={`flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-left text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : 'bg-[#F7F7F4] dark:bg-white/5 text-slate-800 dark:text-slate-200 border-stone-200 dark:border-white/10'
                      }`}
                    >
                      <span className="truncate">{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
                      <span className="font-mono text-[10px] opacity-80 shrink-0">{count}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleGoDirectory('free')}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-left text-xs font-bold border transition-colors cursor-pointer ${
                    activePage === 'tools' && activeDirectoryView === 'free'
                      ? 'bg-teal-700 text-white border-teal-600'
                      : 'bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-500/30'
                  }`}
                >
                  <span className="truncate">সম্পূর্ণ ফ্রি AI</span>
                  <span className="font-mono text-[10px] shrink-0">{FREE_TOOLS_SHOWCASE.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGoDirectory('compare')}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-left text-xs font-bold border transition-colors cursor-pointer ${
                    activePage === 'tools' && activeDirectoryView === 'compare'
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-[#F7F7F4] dark:bg-white/5 text-slate-800 dark:text-slate-200 border-stone-200 dark:border-white/10'
                  }`}
                >
                  <span className="truncate">টুল তুলনা</span>
                  <span className="font-mono text-[10px] shrink-0">১১</span>
                </button>
              </div>
            </div>

            {isAdmin ? (
              <div className="pt-2.5 border-t border-stone-200 dark:border-white/10 space-y-2">
                <p className="px-1 text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400 inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'অ্যাডমিন স্টুডিও কন্ট্রোল' : 'Admin Studio Controls'}</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {onOpenAddPdf && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenAddPdf();
                      }}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-extrabold cursor-pointer"
                    >
                      <FilePlus2 className="w-4 h-4 shrink-0" />
                      <span>{lang === 'bn' ? '+ PDF যোগ' : '+ Add PDF'}</span>
                    </button>
                  )}
                  {onOpenAddPrompt && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenAddPrompt();
                      }}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4 shrink-0" />
                      <span>{lang === 'bn' ? '+ প্রম্পট যোগ' : '+ Add Prompt'}</span>
                    </button>
                  )}
                </div>
                {onSignOut && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSignOut();
                    }}
                    className="flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-white/15 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'অ্যাডমিন লগআউট' : 'Admin Sign Out'}</span>
                  </button>
                )}
              </div>
            ) : !isSignedIn && onAdminSignIn ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => {
                  setMobileOpen(false);
                  onAdminSignIn();
                }}
                className="flex items-center gap-2 w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-500/10 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{lang === 'bn' ? 'অ্যাডমিন লগইন' : 'Admin Login'}</span>
              </button>
            ) : isSignedIn && onSignOut ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="flex items-center gap-2 w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{lang === 'bn' ? 'লগআউট করুন' : 'Sign Out'}</span>
              </button>
            ) : null}

            <div className="pt-2 space-y-2">
              <PWAInstallButton
                lang={lang}
                variant="drawer"
                onAfterAction={() => setMobileOpen(false)}
              />
              {onOpenShareQR && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenShareQR();
                  }}
                  className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl text-sm font-bold border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4 shrink-0" />
                  <span>{lang === 'bn' ? 'QR কোড ও শেয়ার লিংক' : 'QR Code & Share URL'}</span>
                </button>
              )}
            </div>

            <div className="pt-3 mt-2 border-t border-stone-200 dark:border-white/10 flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border border-stone-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              >
                <Globe className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                {lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border border-stone-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
                {theme === 'dark'
                  ? lang === 'bn'
                    ? 'লাইট মোড'
                    : 'Light Mode'
                  : lang === 'bn'
                  ? 'ডার্ক মোড'
                  : 'Dark Mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
