import { useState, type FormEvent } from 'react';
import { Check, ExternalLink, MessageCircle, Send } from 'lucide-react';
import {
  FACEBOOK_MESSENGER_URL,
  FACEBOOK_PAGE_URL,
} from '../data/studioExpansionData';
import type { Language } from '../data/types';

interface TutorialRequestSectionProps {
  lang: Language;
}

export function TutorialRequestSection({ lang }: TutorialRequestSectionProps) {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedTopic = topic.trim();
    if (trimmedTopic.length < 3) {
      setErrorMsg('দয়া করে তুমি কী শিখতে চাও তা কমপক্ষে ৩ অক্ষরে লেখো।');
      return;
    }
    setErrorMsg('');

    const formatted = name.trim()
      ? `টিউটোরিয়াল রিকোয়েস্ট (${name.trim()}): ${trimmedTopic}`
      : `টিউটোরিয়াল রিকোয়েস্ট: ${trimmedTopic}`;

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedNotice(true);
    } catch {
      setCopiedNotice(false);
    }
    setSubmittedMessage(formatted);
  };

  return (
    <section
      id="tutorial-request"
      className="py-14 sm:py-16 bg-white dark:bg-[#0B1014] border-t border-stone-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[#070A0D] border border-amber-500/30 p-6 sm:p-8 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'পরবর্তী গাইড রিকোয়েস্ট' : 'Request Next Guide'}</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                টিউটোরিয়াল চাই?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                কোন AI টুল, ওয়ার্কফ্লো বা অটোমেশন নিয়ে সহজ বাংলা PDF গাইড চাও—নিচে লিখে পাঠাও। কোনো লগইন বা অ্যাকাউন্ট লাগবে না।
              </p>
              <p className="text-sm font-bold text-amber-300 pt-1">
                তোমার চাওয়া টপিকেই পরের টিউটোরিয়াল বানাবো।
              </p>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="tutorial-req-name"
                    className="block text-xs font-bold text-slate-300 mb-1.5"
                  >
                    নাম (ঐচ্ছিক)
                  </label>
                  <input
                    id="tutorial-req-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="তোমার নাম (না দিলেও চলবে)"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1216] border border-white/15 focus:border-amber-400 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tutorial-req-topic"
                    className="block text-xs font-bold text-slate-300 mb-1.5"
                  >
                    তুমি কী শিখতে চাও?
                  </label>
                  <textarea
                    id="tutorial-req-topic"
                    rows={3}
                    value={topic}
                    onChange={(e) => {
                      setTopic(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="যেমন: ফ্রি টুল দিয়ে বাংলা কনটেন্ট বানানো, বা Claude + YouTube Automation..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1216] border border-white/15 focus:border-amber-400 text-sm text-white placeholder:text-slate-500 focus:outline-none resize-y"
                  />
                  {errorMsg && (
                    <p className="mt-1.5 text-xs font-bold text-amber-400">{errorMsg}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>পাঠাও</span>
                  </button>

                  <a
                    href={FACEBOOK_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/5 border border-white/15 hover:border-amber-400/50 text-xs sm:text-sm font-bold text-slate-200 transition-colors"
                  >
                    <span>ফেসবুক পেজে সরাসরি মেসেজ করো</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {submittedMessage && (
                  <div className="p-4 rounded-2xl bg-teal-950/60 border border-teal-500/40 space-y-3">
                    <div className="flex items-start gap-2 text-xs sm:text-sm font-bold text-teal-200">
                      <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>
                        {copiedNotice
                          ? 'তোমার লেখাটা কপি হয়ে গেছে! নিচের বাটনে চাপ দিয়ে মেসেঞ্জার বা ফেসবুক পেজে পেস্ট করে পাঠিয়ে দাও:'
                          : 'নিচের বাটনে চাপ দিয়ে মেসেঞ্জার বা ফেসবুক পেজে তোমার টপিকটি পাঠিয়ে দাও:'}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-slate-200 bg-black/40 rounded-lg px-3 py-2 break-words">
                      {submittedMessage}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={`${FACEBOOK_MESSENGER_URL}?text=${encodeURIComponent(submittedMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold"
                      >
                        <span>মেসেঞ্জারে পাঠাও</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={FACEBOOK_PAGE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold"
                      >
                        <span>ফেসবুক পেজ খোলো (বিকল্প)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
