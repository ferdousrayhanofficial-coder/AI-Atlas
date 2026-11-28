import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Bot, Compass, Lock, Mail, QrCode, ShieldCheck, X } from 'lucide-react';
import type { Language } from '../data/types';
import type { AppPageId } from '../utils/router';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterSectionProps {
  lang: Language;
  onNavigatePage: (page: AppPageId) => void;
  onOpenChat: () => void;
  onOpenShareQR?: () => void;
  showAboutBanner?: boolean;
  isAdmin?: boolean;
  onOpenPrivateAdmin?: () => void;
}

type InfoModalType = 'privacy' | 'terms' | 'contact' | null;

export function FooterSection({
  lang,
  onNavigatePage,
  onOpenChat,
  onOpenShareQR,
  showAboutBanner = false,
  isAdmin = false,
  onOpenPrivateAdmin,
}: FooterSectionProps) {
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  return (
    <>
      {/* About Rayhan AI Studio & Creator Credit Section */}
      {showAboutBanner && (
        <section
          id="about-studio"
          className="py-14 sm:py-16 bg-white dark:bg-[#0B1014] border-t border-stone-200 dark:border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-extrabold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'Rayhan AI Studio সম্পর্কে' : 'About Rayhan AI Studio'}</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                  {lang === 'bn'
                    ? 'AI টুলস, PDF গাইড সিরিজ ও প্রম্পট লাইব্রেরি — সবার জন্য এক ঠিকানায়'
                    : 'AI Tools, PDF Guide Series & Prompt Library in One Studio'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn'
                    ? 'Rayhan AI Studio তৈরি করা হয়েছে ক্রিয়েটর, শিক্ষার্থী ও নির্মাতাদের জন্য—যাতে সবাই সহজে জানতে পারে কোন AI কিসের জন্য, সরাসরি Visit করে ব্যবহার করতে পারে, এবং স্টেপ-বাই-স্টেপ প্রম্পট শিখতে পারে।'
                    : 'Rayhan AI Studio helps creators, students, and builders discover the right AI tools, visit official platforms directly, master AI filmmaking workflows, and copy tested prompts.'}
                </p>
              </div>

              {/* Creator Attribution Card */}
              <div className="lg:col-span-5 p-6 rounded-3xl bg-[#F7F7F4] dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden border border-amber-500/40 shrink-0 bg-[#070A0D]">
                    <img
                      src="/assets/aistudio/Ami_4395add8.jpg"
                      alt={lang === 'bn' ? 'ফেরদৌস রায়হান (Ferdous Rayhan)' : 'Ferdous Rayhan'}
                      className="w-full h-full object-cover object-[50%_20%]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400 inline-flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>{lang === 'bn' ? 'প্রতিষ্ঠাতা ও নির্মাতা' : 'Founder & Creator'}</span>
                    </p>
                    <h3 className="text-lg font-extrabold text-slate-950 dark:text-white leading-snug mt-0.5">
                      {lang === 'bn' ? 'ফেরদৌস রায়হান (Ferdous Rayhan)' : 'Ferdous Rayhan'}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn'
                    ? 'Rayhan AI Studio-এর সম্পূর্ণ AI ডিরেক্টরি, স্টেপ-বাই-স্টেপ PDF গাইড সিরিজ ও প্রম্পট রিসার্চ প্ল্যাটফর্ম পরিকল্পনা ও নির্মাণ করেছেন ফেরদৌস রায়হান।'
                    : 'Founded and architected by Ferdous Rayhan to bring essential AI tools, written PDF guide series, and shareable prompts together.'}
                </p>

                <div className="pt-3 border-t border-stone-200 dark:border-white/10 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenChat}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'AI গাইডের সাথে চ্যাট' : 'Chat with AI Guide'}</span>
                  </button>
                  {onOpenShareQR && (
                    <button
                      type="button"
                      onClick={onOpenShareQR}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-700 hover:bg-teal-600 text-white transition-colors cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'QR কোড ও লিংক' : 'QR & Share URL'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setInfoModal('contact')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-stone-300 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-amber-500 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Obsidian Studio Footer */}
      <footer className="studio-footer-gradient text-slate-200 py-11 text-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigatePage('home')}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-11 h-11 rounded-xl overflow-hidden bg-[#070A0D] ring-1 ring-amber-400/60 shrink-0">
                  <img
                    src="/assets/aistudio/Rayhan_AI_Studio_Emblem_321561a4.png"
                    alt="Rayhan AI Studio"
                    className="w-full h-full object-cover"
                  />
                </span>
                <span className="font-extrabold text-amber-400 tracking-tight text-base">
                  Rayhan AI Studio
                </span>
              </button>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'bn'
                  ? 'AI টুলস ডিরেক্টরি, স্টেপ-বাই-স্টেপ PDF গাইড সিরিজ এবং প্রম্পট লাইব্রেরি।'
                  : 'AI Tools Directory, Step-by-Step PDF Guide Series & Prompt Library.'}
              </p>
              <div className="pt-2">
                <PWAInstallButton lang={lang} variant="footer" />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white mb-3">
                {lang === 'bn' ? 'স্টুডিও পেজসমূহ' : 'Studio Pages'}
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('tools')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'AI ডিরেক্টরি ও টুল গাইড' : 'AI Directory & Tool Guides'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('video-studio')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? '৮ ধাপের PDF গাইড সিরিজ' : '8-Step PDF Guide Series'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('library')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'প্রম্পট লাইব্রেরি' : 'Prompt Library'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('map')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'ইন্টারেক্টিভ AI মানচিত্র' : 'Interactive AI Map'}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white mb-3">
                {lang === 'bn' ? 'জনপ্রিয় গাইড' : 'Popular Guides'}
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('video-studio')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn'
                      ? 'Google Flow (Omni 1.2 Flash) ও Higgsfield'
                      : 'Google Flow & Higgsfield AI'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('tools')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn'
                      ? 'ChatGPT, Claude + MCP ও NotebookLM'
                      : 'ChatGPT, Claude MCP & NotebookLM'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenChat}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'AI গাইড অ্যাসিস্ট্যান্ট' : 'AI Guide Assistant'}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white mb-3">
                {lang === 'bn' ? 'তথ্য ও নীতিমালা' : 'Platform & Legal'}
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {onOpenShareQR && (
                  <li>
                    <button
                      type="button"
                      onClick={onOpenShareQR}
                      className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'QR কোড ও ওয়েবসাইট লিংক' : 'QR Code & Website URL'}</span>
                    </button>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('contact')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'যোগাযোগ ও নির্মাতা' : 'Contact & Creator'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('privacy')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('terms')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'ব্যবহারের শর্তাবলি' : 'Terms of Use'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} Rayhan AI Studio.{' '}
              {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
            </p>
            <div className="flex items-center gap-2">
              <p className="font-bold text-amber-400">
                {lang === 'bn' ? 'নির্মাতা: ফেরদৌস রায়হান' : 'Created by Ferdous Rayhan'}
              </p>
              {onOpenPrivateAdmin && !isAdmin && (
                <button
                  type="button"
                  onClick={onOpenPrivateAdmin}
                  aria-label="Creator Studio Access"
                  title="Creator Access"
                  className="p-1 rounded-md text-slate-600 hover:text-amber-400/80 transition-colors cursor-pointer"
                >
                  <Lock className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Modal for Privacy Policy, Terms of Use, Contact */}
      <AnimatePresence>
        {infoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            onClick={() => setInfoModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-500" />
                  <h3 className="text-lg font-extrabold text-slate-950 dark:text-white">
                    {infoModal === 'privacy'
                      ? lang === 'bn'
                        ? 'প্রাইভেসি পলিসি'
                        : 'Privacy Policy'
                      : infoModal === 'terms'
                      ? lang === 'bn'
                        ? 'ব্যবহারের শর্তাবলি'
                        : 'Terms of Use'
                      : lang === 'bn'
                      ? 'যোগাযোগ ও নির্মাতা তথ্য'
                      : 'Contact & Creator Info'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  aria-label="Close modal"
                  className="p-1 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-2.5">
                {infoModal === 'privacy' && (
                  <>
                    <p>
                      {lang === 'bn'
                        ? 'Rayhan AI Studio-র সব পাবলিক AI টুলস, কোর্স ও প্রম্পট ব্রাউজ করতে দর্শকদের কোনো লগইনের প্রয়োজন হয় না। অ্যাডমিন আপলোড কেবল অনুমোদিত অ্যাকাউন্টের জন্য সংরক্ষিত।'
                        : 'Public visitors can browse all AI tools, courses, and prompt showcases without signing in. Admin uploads are restricted to the verified creator account.'}
                    </p>
                    <p>
                      {lang === 'bn'
                        ? 'AI গাইড চ্যাটবটে ব্যক্তিগত পাসওয়ার্ড বা গোপন নথি শেয়ার করবেন না।'
                        : 'Please avoid sharing passwords or private sensitive credentials in the AI Guide chat.'}
                    </p>
                  </>
                )}

                {infoModal === 'terms' && (
                  <p>
                    {lang === 'bn'
                      ? 'Rayhan AI Studio একটি শিক্ষামূলক ও ক্রিয়েটিভ AI প্ল্যাটফর্ম। সব তৃতীয় পক্ষের AI ওয়েবসাইট ও লোগো সংশ্লিষ্ট প্রতিষ্ঠানের মালিকানাধীন।'
                      : 'Rayhan AI Studio is an educational and creative AI resource hub. All third-party AI tools and logos belong to their respective owners.'}
                  </p>
                )}

                {infoModal === 'contact' && (
                  <>
                    <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10">
                      <img
                        src="/assets/aistudio/Ami_4395add8.jpg"
                        alt={lang === 'bn' ? 'ফেরদৌস রায়হান (Ferdous Rayhan)' : 'Ferdous Rayhan'}
                        className="w-14 h-14 rounded-xl object-cover object-[50%_20%] border border-amber-500/40 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-extrabold text-slate-950 dark:text-white">
                          {lang === 'bn' ? 'ফেরদৌস রায়হান (Ferdous Rayhan)' : 'Ferdous Rayhan'}
                        </p>
                        <p className="text-xs text-amber-700 dark:text-amber-400 font-bold">
                          {lang === 'bn'
                            ? 'প্রতিষ্ঠাতা ও নির্মাতা, Rayhan AI Studio'
                            : 'Founder & Creator, Rayhan AI Studio'}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                          ferdousrayhanofficial@gmail.com
                        </p>
                      </div>
                    </div>
                    <p>
                      {lang === 'bn'
                        ? 'যেকোনো পরামর্শ, AI প্রোজেক্ট কোলাবরেশন বা নতুন টুল সংযোজনের জন্য ইমেইলে যোগাযোগ করতে পারেন।'
                        : 'Reach out anytime for feedback, AI creative collaborations, or new tool suggestions.'}
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
