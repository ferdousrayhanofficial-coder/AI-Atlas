/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { collection, onSnapshot, query, where, type Timestamp } from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import { LayoutGrid, Network } from 'lucide-react';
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
import { StudioHome } from './components/StudioHome';
import { ToolCourseModal } from './components/ToolCourseModal';
import { VideoMasteryPage } from './components/VideoMasteryPage';
import { DIVISION_META, getCategoryById, getFeatureById } from './data';
import { STARTER_SHOWCASES } from './data/starterShowcases';
import {
  parsePdfDeepLinkSlug,
  type PdfGuideSlug,
} from './data/studioExpansionData';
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
  const initialPdfDeepLink = useMemo(() => parsePdfDeepLinkSlug(window.location.search), []);
  const initialRoute = useMemo(() => parseFullRoute(window.location.pathname), []);
  const [activePage, setActivePage] = useState<AppPageId>(
    initialPdfDeepLink ? 'home' : initialRoute.page
  );
  const [activeShowcaseId, setActiveShowcaseId] = useState<string | null>(
    initialPdfDeepLink ? null : initialRoute.showcaseId
  );
  const [deepLinkPdfSlug, setDeepLinkPdfSlug] = useState<PdfGuideSlug | null>(initialPdfDeepLink);

  // Directory view (/tools, /tools/video, /tools/image, /tools/free, /tools/compare) & Guide Modal
  const [directoryView, setDirectoryView] = useState<DirectoryViewId>(() =>
    parseDirectoryView(window.location.pathname)
  );
  const [selectedCourseTool, setSelectedCourseTool] = useState<StudioAiTool | null>(null);

  // Firebase Auth & Firestore Live Showcases State
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [firestoreShowcases, setFirestoreShowcases] = useState<ShowcaseItem[]>([]);
  const [showcasesLoading, setShowcasesLoading] = useState(true);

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

  // AI Guide Chatbot Drawer
  const [chatOpen, setChatOpen] = useState(false);
  const [chatContext, setChatContext] = useState<string | null>(null);

  // Bookmarks & Recent
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>(() =>
    readStoredList(BOOKMARKS_STORAGE_KEY)
  );
  const [recent, setRecent] = useState<BookmarkRecord[]>(() =>
    readStoredList(RECENT_STORAGE_KEY)
  );

  // Startup Firestore Connection Test + Auth Listener
  useEffect(() => {
    void testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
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

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync html lang and document title with active page, category view, or active showcase
  useEffect(() => {
    document.documentElement.lang = lang;
    if (activePage === 'library' && activeShowcaseId) {
      const found = allShowcases.find((s) => s.id === activeShowcaseId);
      if (found) {
        document.title = `${found.title} — Rayhan AI Studio`;
        return;
      }
    }
    if (activePage === 'tools' && directoryView !== 'hub') {
      if (directoryView === 'free') {
        document.title =
          lang === 'bn'
            ? 'সম্পূর্ণ ফ্রি AI টুলস — Rayhan AI Studio'
            : 'Free AI Tools — Rayhan AI Studio';
        return;
      }
      if (directoryView === 'compare') {
        document.title =
          lang === 'bn'
            ? 'কোন কাজে কোন টুল সেরা — Rayhan AI Studio'
            : 'AI Tool Comparison — Rayhan AI Studio';
        return;
      }
      const cat = getCategoryMeta(directoryView);
      document.title = `${lang === 'bn' ? cat.title_bn : cat.title_en} — Rayhan AI Studio`;
      return;
    }
    const meta = getPageMeta(activePage);
    document.title = lang === 'bn' ? meta.title_bn : meta.title_en;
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
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Admin sign-in cancelled or failed:', err);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out failed:', err);
    }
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
        isAdmin={isAdmin}
        isSignedIn={Boolean(user)}
        authBusy={authBusy}
        onAdminSignIn={handleAdminSignIn}
      />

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
                deepLinkPdfSlug={deepLinkPdfSlug}
                onConsumeDeepLink={() => setDeepLinkPdfSlug(null)}
                onJumpToPdfGuide={(slug) => {
                  const card = document.getElementById(`pdf-card-${slug}`);
                  if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                  setDeepLinkPdfSlug(slug);
                }}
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
        showAboutBanner={activePage === 'home'}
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
