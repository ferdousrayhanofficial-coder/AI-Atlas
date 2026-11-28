/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import {
  FilePlus2,
  LayoutGrid,
  Lock,
  LogIn,
  LogOut,
  Network,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AdminPdfModal } from './components/AdminPdfModal';
import { AdminUploadModal } from './components/AdminUploadModal';
import { AiChatDrawer } from './components/AiChatDrawer';
import { AiDirectoryPage } from './components/AiDirectoryPage';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { DetailDrawer } from './components/DetailDrawer';
import { DirectoryExplorer } from './components/DirectoryExplorer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExploreAiMap } from './components/ExploreAiMap';
import { FooterSection } from './components/FooterSection';
import { GlossaryRoadmapSection } from './components/GlossaryRoadmapSection';
import { Header } from './components/Header';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PromptLibraryPage } from './components/PromptLibraryPage';
import { ShareQRModal } from './components/ShareQRModal';
import { StudioHome } from './components/StudioHome';
import { ToolCourseModal } from './components/ToolCourseModal';
import { VideoMasteryPage } from './components/VideoMasteryPage';
import { DIVISION_META, getCategoryById, getFeatureById } from './data';
import { STARTER_SHOWCASES } from './data/starterShowcases';
import { PDF_GUIDES, parsePdfDeepLinkSlug } from './data/studioExpansionData';
import type { LivePdfGuideItem } from './utils/pdfGuideValidation';
import {
  getCategoryMeta,
  type StudioAiTool,
  type StudioCategoryId,
} from './data/studioDirectory';
import type {
  AtlasCategory,
  BookmarkRecord,
  DivisionId,
  FeatureDetail,
  Language,
} from './data/types';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isAdminEmail,
  OperationType,
  testFirestoreConnection,
} from './firebase';
import {
  getPageMeta,
  getPathForDirectoryView,
  getPathForPage,
  parseDirectoryView,
  parseFullRoute,
  type AppPageId,
  type DirectoryViewId,
} from './utils/router';
import type { ShowcaseItem } from './utils/showcaseValidation';
import {
  BOOKMARKS_STORAGE_KEY,
  RECENT_STORAGE_KEY,
  pushRecentList,
  readStoredList,
  toggleBookmarkList,
  writeStoredList,
} from './utils/storage';

function StudioAppInner() {
  const [lang, setLang] = useState<Language>('bn');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  // True Multi-Page Routing + Direct /p/:slug Share Link & ?pdf=:slug Deep-Link State
  const initialPdfDeepLink = useMemo(() => {
    const starterSlug = parsePdfDeepLinkSlug(window.location.search);
    if (starterSlug) return starterSlug;
    const raw = new URLSearchParams(window.location.search).get('pdf')?.trim() ?? '';
    return /^[a-zA-Z0-9_-]{1,128}$/.test(raw) ? raw : null;
  }, []);
  const initialRoute = useMemo(() => parseFullRoute(window.location.pathname), []);
  const [activePage, setActivePage] = useState<AppPageId>(
    initialPdfDeepLink ? 'home' : initialRoute.page
  );
  const [activeShowcaseId, setActiveShowcaseId] = useState<string | null>(
    initialPdfDeepLink ? null : initialRoute.showcaseId
  );
  const [deepLinkPdfSlug, setDeepLinkPdfSlug] = useState<string | null>(initialPdfDeepLink);

  // Directory view (/tools, /tools/video, /tools/image, /tools/free, /tools/compare) & Guide Modal
  const [directoryView, setDirectoryView] = useState<DirectoryViewId>(() =>
    parseDirectoryView(window.location.pathname)
  );
  const [selectedCourseTool, setSelectedCourseTool] = useState<StudioAiTool | null>(null);

  // Firebase Auth & Firestore Live Showcases + PDF Guides State
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [firestoreShowcases, setFirestoreShowcases] = useState<ShowcaseItem[]>([]);
  const [firestorePdfGuides, setFirestorePdfGuides] = useState<LivePdfGuideItem[]>([]);
  const [showcasesLoading, setShowcasesLoading] = useState(true);

  // Global Admin Studio Modals (accessible ONLY to verified ferdousrayhanofficial@gmail.com)
  const [globalPromptModalOpen, setGlobalPromptModalOpen] = useState(false);
  const [adminPdfModalOpen, setAdminPdfModalOpen] = useState(false);
  const [editingPdfGuide, setEditingPdfGuide] = useState<LivePdfGuideItem | null>(null);
  const [privateAdminModalOpen, setPrivateAdminModalOpen] = useState(() => {
    const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
    const params = new URLSearchParams(window.location.search);
    return path === '/admin' || params.get('admin') === '1';
  });
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);

  const isAdmin = useMemo(
    () => Boolean(user && isAdminEmail(user.email, user.emailVerified)),
    [user]
  );

  // Interactive Map sub-states
  const [mapPageMode, setMapPageMode] = useState<'map' | 'directory'>('map');
  const [expandedRoot, setExpandedRoot] = useState<boolean>(true);
  const [activeMapDivision, setActiveMapDivision] = useState<DivisionId | null>(null);
  const [mapDirectoryTab, setMapDirectoryTab] = useState<
    'capabilities' | 'industries' | 'specialized'
  >('capabilities');

  // Detail Drawer (for /map nodes)
  const [selectedCategory, setSelectedCategory] = useState<AtlasCategory | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<FeatureDetail | null>(null);

  // AI Guide Chatbot & Share QR Modals
  const [chatOpen, setChatOpen] = useState(false);
  const [chatContext, setChatContext] = useState<string | null>(null);
  const [shareQrOpen, setShareQrOpen] = useState(false);

  // Bookmarks & Recent
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>(() =>
    readStoredList(BOOKMARKS_STORAGE_KEY)
  );
  const [recent, setRecent] = useState<BookmarkRecord[]>(() =>
    readStoredList(RECENT_STORAGE_KEY)
  );

  // Startup Firestore Connection Test + Auth Listener (strictly rejects non-admin sessions)
  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser && !isAdminEmail(firebaseUser.email, firebaseUser.emailVerified)) {
        void signOut(auth);
        setUser(null);
      } else {
        setUser(firebaseUser);
        if (firebaseUser && isAdminEmail(firebaseUser.email, firebaseUser.emailVerified)) {
          setPrivateAdminModalOpen(false);
          setAdminAuthError(null);
        }
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Live Firestore Showcases Subscription
  useEffect(() => {
    if (!authReady) return;
    setShowcasesLoading(true);
    const colRef = collection(db, 'showcases');
    const q = isAdmin ? query(colRef) : query(colRef, where('isPublished', '==', true));

    const unsub = onSnapshot(
      q,
      (snap) => {
        const docs: ShowcaseItem[] = snap.docs.map((docSnap) => {
          const data = docSnap.data();
          const createdTs = data.createdAt as Timestamp | undefined;
          const updatedTs = data.updatedAt as Timestamp | undefined;
          return {
            id: docSnap.id,
            title: String(data.title ?? ''),
            summary: String(data.summary ?? ''),
            category: data.category ?? 'video-generation',
            videoUrl: String(data.videoUrl ?? ''),
            thumbnailUrl: String(data.thumbnailUrl ?? ''),
            toolsUsed: Array.isArray(data.toolsUsed) ? data.toolsUsed.map(String) : [],
            prompts: Array.isArray(data.prompts) ? data.prompts : [],
            researchNotes: String(data.researchNotes ?? ''),
            isPublished: Boolean(data.isPublished),
            authorId: String(data.authorId ?? ''),
            authorName: String(data.authorName ?? 'Rayhan AI Studio'),
            createdAtMs: createdTs?.toMillis ? createdTs.toMillis() : Date.now(),
            updatedAtMs: updatedTs?.toMillis ? updatedTs.toMillis() : Date.now(),
          };
        });
        docs.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
        setFirestoreShowcases(docs);
        setShowcasesLoading(false);
      },
      (err) => {
        setShowcasesLoading(false);
        try {
          handleFirestoreError(err, OperationType.LIST, 'showcases');
        } catch {
          // Non-fatal fallback: starter showcases remain visible if offline
        }
      }
    );

    return () => unsub();
  }, [authReady, isAdmin]);

  // Live Firestore PDF Guides Subscription
  useEffect(() => {
    if (!authReady) return;
    const colRef = collection(db, 'pdfGuides');
    const q = isAdmin ? query(colRef) : query(colRef, where('isPublished', '==', true));

    const unsub = onSnapshot(
      q,
      (snap) => {
        const docs: LivePdfGuideItem[] = snap.docs.map((docSnap) => {
          const data = docSnap.data();
          const createdTs = data.createdAt as Timestamp | undefined;
          const updatedTs = data.updatedAt as Timestamp | undefined;
          return {
            slug: docSnap.id,
            title_bn: String(data.title_bn ?? ''),
            summary_bn: String(data.summary_bn ?? ''),
            modelTag: String(data.modelTag ?? 'AI Guide'),
            keyword: String(data.keyword ?? ''),
            driveUrl: String(data.driveUrl ?? ''),
            isPublished: Boolean(data.isPublished),
            authorId: String(data.authorId ?? ''),
            authorName: String(data.authorName ?? 'Rayhan AI Studio'),
            createdAtMs: createdTs?.toMillis ? createdTs.toMillis() : Date.now(),
            updatedAtMs: updatedTs?.toMillis ? updatedTs.toMillis() : Date.now(),
            isStarterGuide: false,
          };
        });
        docs.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
        setFirestorePdfGuides(docs);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'pdfGuides');
        } catch {
          // Non-fatal fallback: starter PDF guides remain visible if offline
        }
      }
    );

    return () => unsub();
  }, [authReady, isAdmin]);

  // Merge Firestore live showcases + starter showcase blueprints (deduped by slug)
  const allShowcases = useMemo(() => {
    const seen = new Set<string>();
    const combined: ShowcaseItem[] = [];
    for (const item of firestoreShowcases) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    for (const starter of STARTER_SHOWCASES) {
      if (!seen.has(starter.id)) {
        seen.add(starter.id);
        combined.push(starter);
      }
    }
    return combined;
  }, [firestoreShowcases]);

  // Merge Firestore live PDF guides (newest first) + starter PDF guides
  const allPdfGuides = useMemo<LivePdfGuideItem[]>(() => {
    const seen = new Set<string>();
    const combined: LivePdfGuideItem[] = [];
    for (const g of firestorePdfGuides) {
      if (!seen.has(g.slug)) {
        seen.add(g.slug);
        combined.push(g);
      }
    }
    for (const starter of PDF_GUIDES) {
      if (!seen.has(starter.slug)) {
        seen.add(starter.slug);
        combined.push({
          ...starter,
          isPublished: true,
          isStarterGuide: true,
        });
      }
    }
    return combined;
  }, [firestorePdfGuides]);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync html lang, document title, canonical URL, and OpenGraph tags with active route
  useEffect(() => {
    document.documentElement.lang = lang;

    let resolvedTitle = '';
    if (activePage === 'library' && activeShowcaseId) {
      const found = allShowcases.find((s) => s.id === activeShowcaseId);
      if (found) {
        resolvedTitle = `${found.title} – Rayhan AI Studio`;
      }
    }
    if (!resolvedTitle && activePage === 'tools' && directoryView !== 'hub') {
      if (directoryView === 'free') {
        resolvedTitle =
          lang === 'bn'
            ? 'সম্পূর্ণ ফ্রি AI টুলস – Rayhan AI Studio'
            : 'Free AI Tools – Rayhan AI Studio';
      } else if (directoryView === 'compare') {
        resolvedTitle =
          lang === 'bn'
            ? 'কোন কাজে কোন টুল সেরা – Rayhan AI Studio'
            : 'AI Tool Comparison – Rayhan AI Studio';
      } else {
        const cat = getCategoryMeta(directoryView);
        resolvedTitle = `${lang === 'bn' ? cat.title_bn : cat.title_en} – Rayhan AI Studio`;
      }
    }
    if (!resolvedTitle) {
      const meta = getPageMeta(activePage);
      resolvedTitle = lang === 'bn' ? meta.title_bn : meta.title_en;
    }

    document.title = resolvedTitle;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.href = canonicalUrl;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = resolvedTitle;
  }, [lang, activePage, activeShowcaseId, directoryView, allShowcases]);

  // Listen for browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseFullRoute(window.location.pathname);
      setActivePage(parsed.page);
      setActiveShowcaseId(parsed.showcaseId);
      if (parsed.page === 'tools') {
        setDirectoryView(parseDirectoryView(window.location.pathname));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Close open drawers/modals on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedCourseTool) {
          setSelectedCourseTool(null);
        } else if (selectedFeature) {
          setSelectedFeature(null);
        } else if (selectedCategory) {
          setSelectedCategory(null);
        } else if (chatOpen) {
          setChatOpen(false);
        } else if (bookmarksOpen) {
          setBookmarksOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCourseTool, selectedFeature, selectedCategory, chatOpen, bookmarksOpen]);

  const navigateToPage = useCallback((page: AppPageId, showcaseId: string | null = null) => {
    setActivePage(page);
    setActiveShowcaseId(page === 'library' ? showcaseId : null);
    if (page === 'tools') {
      setDirectoryView('hub');
    }
    const nextPath = getPathForPage(page, showcaseId);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page, showcaseId }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToDirectoryView = useCallback((view: DirectoryViewId) => {
    setActivePage('tools');
    setActiveShowcaseId(null);
    setDirectoryView(view);
    const nextPath = getPathForDirectoryView(view);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: 'tools', directoryView: view }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectShowcase = useCallback(
    (id: string | null) => {
      navigateToPage('library', id);
    },
    [navigateToPage]
  );

  const handleSelectCategoryInDirectory = useCallback(
    (catId: StudioCategoryId) => {
      navigateToDirectoryView(catId);
    },
    [navigateToDirectoryView]
  );

  const handleAdminSignIn = useCallback(async () => {
    setAuthBusy(true);
    setAdminAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (!isAdminEmail(cred.user.email, cred.user.emailVerified)) {
        await signOut(auth);
        setAdminAuthError(
          lang === 'bn'
            ? 'দুঃখিত, শুধুমাত্র নির্মাতা (ferdousrayhanofficial@gmail.com) অ্যাডমিন হিসেবে লগইন করতে পারবেন।'
            : 'Access denied. Only the verified owner (ferdousrayhanofficial@gmail.com) can sign in.'
        );
        return;
      }
      setPrivateAdminModalOpen(false);
    } catch (err) {
      console.error('Admin sign-in cancelled or failed:', err);
    } finally {
      setAuthBusy(false);
    }
  }, [lang]);

  const handleSignOut = useCallback(async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out failed:', err);
    }
  }, []);

  const handleDeletePdfGuide = useCallback(
    async (guide: LivePdfGuideItem) => {
      if (!isAdmin || guide.isStarterGuide) return;
      try {
        await deleteDoc(doc(db, 'pdfGuides', guide.slug));
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.DELETE, `pdfGuides/${guide.slug}`);
        } catch {
          // Handled safely
        }
      }
    },
    [isAdmin]
  );

  const openAddPdfModal = useCallback(() => {
    setEditingPdfGuide(null);
    setAdminPdfModalOpen(true);
  }, []);

  const openEditPdfModal = useCallback((guide: LivePdfGuideItem) => {
    setEditingPdfGuide(guide);
    setAdminPdfModalOpen(true);
  }, []);

  const openAddPromptModal = useCallback(() => {
    setGlobalPromptModalOpen(true);
  }, []);

  const bookmarkedIds = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);

  const recordRecent = useCallback((item: Omit<BookmarkRecord, 'savedAt'>) => {
    setRecent((prev) => {
      const next = pushRecentList(prev, item);
      writeStoredList(RECENT_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const handleOpenCategory = useCallback(
    (cat: AtlasCategory) => {
      setSelectedCategory(cat);
      setSelectedFeature(null);
      recordRecent({
        id: cat.id,
        kind: 'category',
        title_bn: cat.title_bn,
        title_en: cat.title_en,
        division: DIVISION_META[cat.division].title_en,
      });
    },
    [recordRecent]
  );

  const handleOpenFeature = useCallback(
    (feat: FeatureDetail, parent: AtlasCategory) => {
      setSelectedCategory(parent);
      setSelectedFeature(feat);
      recordRecent({
        id: feat.id,
        kind: 'feature',
        title_bn: feat.title_bn,
        title_en: feat.title_en,
        division: parent.title_en,
      });
    },
    [recordRecent]
  );

  const handleToggleCategoryBookmark = useCallback((cat: AtlasCategory) => {
    setBookmarks((prev) => {
      const next = toggleBookmarkList(prev, {
        id: cat.id,
        kind: 'category',
        title_bn: cat.title_bn,
        title_en: cat.title_en,
        division: DIVISION_META[cat.division].title_en,
      });
      writeStoredList(BOOKMARKS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const handleToggleActiveDetailBookmark = useCallback(() => {
    if (selectedFeature && selectedCategory) {
      setBookmarks((prev) => {
        const next = toggleBookmarkList(prev, {
          id: selectedFeature.id,
          kind: 'feature',
          title_bn: selectedFeature.title_bn,
          title_en: selectedFeature.title_en,
          division: selectedCategory.title_en,
        });
        writeStoredList(BOOKMARKS_STORAGE_KEY, next);
        return next;
      });
      return;
    }
    if (selectedCategory) {
      handleToggleCategoryBookmark(selectedCategory);
    }
  }, [selectedFeature, selectedCategory, handleToggleCategoryBookmark]);

  const handleRemoveBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const next = prev.filter((b) => b.id !== id);
      writeStoredList(BOOKMARKS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const handleOpenBookmarkRecord = useCallback(
    (rec: BookmarkRecord) => {
      if (rec.kind === 'feature') {
        const feat = getFeatureById(rec.id);
        if (feat) {
          const parent = getCategoryById(feat.parentCategoryId);
          if (parent) {
            handleOpenFeature(feat, parent);
            return;
          }
        }
      }
      const cat = getCategoryById(rec.id);
      if (cat) {
        handleOpenCategory(cat);
      }
    },
    [handleOpenCategory, handleOpenFeature]
  );

  const handleAskAi = useCallback((topic: string) => {
    setChatContext(topic);
    setChatOpen(true);
  }, []);

  const isActiveDetailBookmarked = selectedFeature
    ? bookmarkedIds.has(selectedFeature.id)
    : selectedCategory
    ? bookmarkedIds.has(selectedCategory.id)
    : false;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F4] dark:bg-[#070A0D] text-[#0B0F12] dark:text-slate-100 transition-colors duration-200">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activePage={activePage}
        activeDirectoryView={directoryView}
        onNavigatePage={(p) => navigateToPage(p, null)}
        onNavigateDirectoryView={navigateToDirectoryView}
        bookmarkCount={bookmarks.length}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        onOpenChat={() => setChatOpen(true)}
        onOpenShareQR={() => setShareQrOpen(true)}
        isAdmin={isAdmin}
        isSignedIn={Boolean(user)}
        authBusy={authBusy}
        onAdminSignIn={handleAdminSignIn}
        onSignOut={handleSignOut}
        onOpenAddPdf={openAddPdfModal}
        onOpenAddPrompt={openAddPromptModal}
      />

      {/* Always-Visible Admin Quick-Action Bar (Mobile + Desktop) right after Sign-In */}
      {isAdmin && (
        <div className="bg-[#070A0D] border-b border-teal-500/35 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-teal-300">
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
              <span>
                {lang === 'bn' ? 'অ্যাডমিন স্টুডিও চালু আছে' : 'Admin Studio Active'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openAddPdfModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 text-white text-xs font-extrabold cursor-pointer transition-colors"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? '+ PDF যোগ করুন' : '+ Add PDF'}</span>
              </button>
              <button
                type="button"
                onClick={openAddPromptModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? '+ প্রম্পট যোগ করুন' : '+ Add Prompt'}</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 hover:border-amber-400/50 text-xs font-bold text-slate-300 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'লগআউট' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Helpful account notice if signed in with a non-admin email */}
      {user && !isAdmin && (
        <div className="bg-amber-950/90 border-b border-amber-500/35 text-amber-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span>
              {lang === 'bn'
                ? `আপনি ${user.email} দিয়ে লগইন আছেন। PDF বা প্রম্পট যোগ করতে অ্যাডমিন ইমেইল (ferdousrayhanofficial@gmail.com) দিয়ে লগইন করুন।`
                : `Signed in as ${user.email}. Sign in with the admin email (ferdousrayhanofficial@gmail.com) to add PDFs or prompts.`}
            </span>
            <button
              type="button"
              onClick={async () => {
                await handleSignOut();
                await handleAdminSignIn();
              }}
              className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold cursor-pointer shrink-0"
            >
              {lang === 'bn' ? 'অ্যাকাউন্ট বদলান' : 'Switch Account'}
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activePage}-${activePage === 'tools' ? directoryView : activeShowcaseId ?? 'list'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* PAGE 1: RAYHAN AI STUDIO HOME */}
            {activePage === 'home' && (
              <StudioHome
                lang={lang}
                onNavigatePage={navigateToPage}
                onSelectCategoryInDirectory={handleSelectCategoryInDirectory}
                onOpenToolCourse={(tool) => setSelectedCourseTool(tool)}
                showcases={allShowcases}
                pdfGuides={allPdfGuides}
                deepLinkPdfSlug={deepLinkPdfSlug}
                onConsumeDeepLink={() => setDeepLinkPdfSlug(null)}
                onJumpToPdfGuide={(slug) => {
                  const card = document.getElementById(`pdf-card-${slug}`);
                  if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                  setDeepLinkPdfSlug(slug);
                }}
                isAdmin={isAdmin}
                onOpenAddPdf={openAddPdfModal}
                onEditPdf={openEditPdfModal}
                onDeletePdf={handleDeletePdfGuide}
                onOpenAddPrompt={openAddPromptModal}
              />
            )}

            {/* PAGE 2: DEDICATED AI DIRECTORY HUB & 11 CATEGORY PAGES + FREE + COMPARE */}
            {activePage === 'tools' && (
              <AiDirectoryPage
                lang={lang}
                activeView={directoryView}
                onSelectView={navigateToDirectoryView}
                onOpenToolCourse={(tool) => setSelectedCourseTool(tool)}
              />
            )}

            {/* PAGE 3: COMPLETE AI VIDEO GENERATION MASTERY COURSE */}
            {activePage === 'video-studio' && (
              <VideoMasteryPage
                lang={lang}
                onOpenLibrary={() => navigateToPage('library')}
              />
            )}

            {/* PAGE 4: FIREBASE VIDEO & PROMPT LIBRARY + DIRECT /p/:slug SHARE LINKS */}
            {activePage === 'library' && (
              <PromptLibraryPage
                lang={lang}
                showcases={allShowcases}
                loading={showcasesLoading}
                activeShowcaseId={activeShowcaseId}
                onSelectShowcase={handleSelectShowcase}
                user={user}
                isAdmin={isAdmin}
                authBusy={authBusy}
                onAdminSignIn={handleAdminSignIn}
                onSignOut={handleSignOut}
              />
            )}

            {/* PAGE 5: INTERACTIVE AI KNOWLEDGE MAP */}
            {activePage === 'map' && (
              <div className="min-h-[82vh]">
                <div className="border-b border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#0D1216]/90">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center p-1 rounded-xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setMapPageMode('map')}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          mapPageMode === 'map'
                            ? 'bg-amber-500 text-slate-950'
                            : 'text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400'
                        }`}
                      >
                        <Network className="w-4 h-4" />
                        <span>
                          {lang === 'bn' ? 'ইন্টারেক্টিভ ফ্লো মানচিত্র' : 'Interactive Flow Map'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapPageMode('directory')}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                          mapPageMode === 'directory'
                            ? 'bg-amber-500 text-slate-950'
                            : 'text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400'
                        }`}
                      >
                        <LayoutGrid className="w-4 h-4" />
                        <span>
                          {lang === 'bn'
                            ? 'সব ৬২+ বিভাগ ব্রাউজ করুন'
                            : 'Browse All 62+ Categories'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {mapPageMode === 'map' ? (
                  <ExploreAiMap
                    lang={lang}
                    expandedRoot={expandedRoot}
                    onToggleRoot={setExpandedRoot}
                    activeDivision={activeMapDivision}
                    onSelectDivision={setActiveMapDivision}
                    onOpenCategory={handleOpenCategory}
                    onOpenFeature={handleOpenFeature}
                  />
                ) : (
                  <DirectoryExplorer
                    lang={lang}
                    activeTab={mapDirectoryTab}
                    onChangeTab={setMapDirectoryTab}
                    onOpenCategory={handleOpenCategory}
                    bookmarkedIds={bookmarkedIds}
                    onToggleBookmark={handleToggleCategoryBookmark}
                  />
                )}

                {/* STEP 8: AI GLOSSARY (20 TERMS) + 4-LEVEL LEARNING ROADMAP BELOW MAP */}
                <GlossaryRoadmapSection lang={lang} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <FooterSection
        lang={lang}
        onNavigatePage={(p) => navigateToPage(p, null)}
        onOpenChat={() => setChatOpen(true)}
        onOpenShareQR={() => setShareQrOpen(true)}
        showAboutBanner={activePage === 'home'}
        isAdmin={isAdmin}
        onOpenPrivateAdmin={() => {
          setAdminAuthError(null);
          setPrivateAdminModalOpen(true);
        }}
      />

      {/* Flagship AI Tool Full Course Slide-Over Modal */}
      <ToolCourseModal
        tool={selectedCourseTool}
        lang={lang}
        onClose={() => setSelectedCourseTool(null)}
        onAskAi={handleAskAi}
      />

      {/* Interactive Map Detail Drawer */}
      <DetailDrawer
        lang={lang}
        category={selectedCategory}
        feature={selectedFeature}
        onClose={() => {
          setSelectedCategory(null);
          setSelectedFeature(null);
        }}
        onSelectCategory={handleOpenCategory}
        onSelectFeature={handleOpenFeature}
        onBackToCategory={() => setSelectedFeature(null)}
        isBookmarked={isActiveDetailBookmarked}
        onToggleBookmark={handleToggleActiveDetailBookmark}
        onAskAi={handleAskAi}
      />

      {/* Bookmarks & Recently Viewed Drawer */}
      <BookmarksDrawer
        lang={lang}
        isOpen={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        bookmarks={bookmarks}
        recent={recent}
        onOpenRecord={handleOpenBookmarkRecord}
        onRemoveBookmark={handleRemoveBookmark}
      />

      {/* Built-in Fast AI Guide Chatbot Drawer */}
      <AiChatDrawer
        lang={lang}
        isOpen={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
        contextTopic={chatContext}
        onClearContext={() => setChatContext(null)}
      />

      {/* Global Admin Modals (Add/Edit PDF Guide & Add Prompt Blueprint from ANY page) */}
      {isAdmin && user && (
        <>
          <AdminPdfModal
            key={editingPdfGuide?.slug ?? 'new-pdf-guide'}
            isOpen={adminPdfModalOpen}
            lang={lang}
            authorId={user.uid}
            authorName={user.displayName || 'Rayhan AI Studio'}
            editingGuide={editingPdfGuide}
            onClose={() => {
              setAdminPdfModalOpen(false);
              setEditingPdfGuide(null);
            }}
            onSaved={(savedSlug) => {
              setAdminPdfModalOpen(false);
              setEditingPdfGuide(null);
              navigateToPage('home');
              setDeepLinkPdfSlug(savedSlug);
              window.setTimeout(() => {
                const card = document.getElementById(`pdf-card-${savedSlug}`);
                if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 160);
            }}
          />
          <AdminUploadModal
            key="global-admin-prompt-create"
            isOpen={globalPromptModalOpen}
            lang={lang}
            authorId={user.uid}
            authorName={user.displayName || 'Rayhan AI Studio'}
            editingItem={null}
            onClose={() => setGlobalPromptModalOpen(false)}
            onSaved={(savedSlug) => {
              setGlobalPromptModalOpen(false);
              navigateToPage('library', savedSlug);
            }}
          />
        </>
      )}

      {/* Private Owner-Only Admin Sign-In Gate (/admin, ?admin=1, or discreet footer lock) */}
      {privateAdminModalOpen && !isAdmin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Creator Admin Login"
          onClick={() => setPrivateAdminModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 p-6 shadow-2xl space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
                    {lang === 'bn' ? 'অ্যাডমিন স্টুডিও অ্যাক্সেস' : 'Creator Studio Access'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'শুধুমাত্র নির্মাতার অনুমোদিত Gmail-এর জন্য'
                      : 'Restricted to verified studio owner only'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPrivateAdminModalOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {adminAuthError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/35 text-xs font-semibold text-rose-700 dark:text-rose-200 leading-relaxed">
                {adminAuthError}
              </div>
            )}

            <button
              type="button"
              disabled={authBusy}
              onClick={handleAdminSignIn}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-extrabold shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>
                {authBusy
                  ? lang === 'bn'
                    ? 'যাচাই হচ্ছে...'
                    : 'Verifying...'
                  : lang === 'bn'
                  ? 'Google দিয়ে অ্যাডমিন লগইন'
                  : 'Sign in with Owner Google'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Website QR Code & Direct Share URL Modal */}
      <ShareQRModal
        lang={lang}
        isOpen={shareQrOpen}
        onClose={() => setShareQrOpen(false)}
      />

      {/* PWA Offline Status Banner */}
      <OfflineIndicator lang={lang} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudioAppInner />
    </ErrorBoundary>
  );
}
