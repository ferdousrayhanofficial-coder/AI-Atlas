import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bookmark, Clock, Trash2, X } from 'lucide-react';
import type { BookmarkRecord, Language } from '../data/types';

interface BookmarksDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  bookmarks: BookmarkRecord[];
  recent: BookmarkRecord[];
  onOpenRecord: (rec: BookmarkRecord) => void;
  onRemoveBookmark: (id: string) => void;
}

export function BookmarksDrawer({
  lang,
  isOpen,
  onClose,
  bookmarks,
  recent,
  onOpenRecord,
  onRemoveBookmark,
}: BookmarksDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#04241A]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'bn' ? 'সংরক্ষিত ও সাম্প্রতিক বিষয়' : 'Bookmarks & Recently Viewed'}
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="w-full max-w-md h-full bg-white dark:bg-[#071A14] border-l border-emerald-900/15 dark:border-emerald-500/25 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-emerald-900/10 dark:border-emerald-500/20 bg-[#F5FBF7] dark:bg-[#092119] flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-[#053B2C] dark:text-white">
                  {lang === 'bn' ? 'বুকমার্ক ও সাম্প্রতিক' : 'Bookmarks & Recent'}
                </h2>
                <p className="text-[11px] text-emerald-900/65 dark:text-emerald-200/70">
                  {lang === 'bn'
                    ? 'লগইন ছাড়াই আপনার ব্রাউজারে সংরক্ষিত থাকে'
                    : 'Stored locally in your browser — no login required'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="p-1.5 rounded-lg text-emerald-800/70 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-3">
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'bn'
                      ? `সংরক্ষিত বিষয় (${bookmarks.length})`
                      : `Saved Bookmarks (${bookmarks.length})`}
                  </span>
                </div>

                {bookmarks.length === 0 ? (
                  <p className="text-xs text-emerald-900/70 dark:text-emerald-200/70 p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    {lang === 'bn'
                      ? 'এখনো কোনো বিষয় বুকমার্ক করা হয়নি। যেকোনো AI বিভাগ বা ফিচারের বুকমার্ক আইকনে ক্লিক করে সংরক্ষণ করুন।'
                      : 'No bookmarks yet. Click the bookmark icon on any AI category or feature to save it here.'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {bookmarks.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20 flex items-center justify-between gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onOpenRecord(item);
                            onClose();
                          }}
                          className="text-left min-w-0 flex-1 group cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#053B2C] dark:text-white group-hover:text-[#16A34A] truncate">
                            {lang === 'bn' ? item.title_bn : item.title_en}
                          </p>
                          <p className="text-[11px] text-emerald-900/60 dark:text-emerald-200/60 truncate">
                            {item.division}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveBookmark(item.id)}
                          aria-label={lang === 'bn' ? 'বুকমার্ক মুছুন' : 'Remove bookmark'}
                          className="p-1.5 rounded-lg text-emerald-900/45 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900/65 dark:text-emerald-300/70 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'bn'
                      ? `সাম্প্রতিক দেখা (${recent.length})`
                      : `Recently Viewed (${recent.length})`}
                  </span>
                </div>

                {recent.length === 0 ? (
                  <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65">
                    {lang === 'bn'
                      ? 'আপনি যে বিষয়গুলো দেখবেন, সেগুলো এখানে স্বয়ংক্রিয়ভাবে যুক্ত হবে।'
                      : 'Topics you open will appear here automatically.'}
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {recent.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onOpenRecord(item);
                          onClose();
                        }}
                        className="w-full p-2.5 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20 hover:border-[#16A34A] text-left flex items-center justify-between gap-2 group cursor-pointer"
                      >
                        <span className="text-xs font-semibold text-[#053B2C] dark:text-emerald-100 group-hover:text-[#16A34A] truncate">
                          {lang === 'bn' ? item.title_bn : item.title_en}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-emerald-700/60 group-hover:text-[#16A34A] shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
