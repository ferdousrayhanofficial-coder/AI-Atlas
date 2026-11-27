import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  GraduationCap,
  Network,
  Play,
  Search,
} from 'lucide-react';
import {
  AI_GLOSSARY,
  GOAL_DISCOVERY_ITEMS,
  LEARNING_PATH_STAGES,
  getCategoryById,
} from '../data';
import type { AtlasCategory, Language } from '../data/types';

interface LearningHubSectionProps {
  lang: Language;
  onOpenCategory: (cat: AtlasCategory) => void;
  onOpenWorkflow: (workflowId: string) => void;
}

type HubTab = 'path' | 'glossary' | 'goals' | 'connected';

const CONNECTED_PROJECTS = [
  {
    id: 'proj-youtube',
    label_bn: 'একটি YouTube ভিডিও প্রজেক্ট',
    label_en: 'A Complete YouTube Video Project',
    nodes: [
      { catId: 'cap-research-knowledge', role_bn: 'গবেষণা ও তথ্য যাচাই', role_en: 'Research & Facts' },
      { catId: 'cap-text-language', role_bn: 'স্ক্রিপ্ট, হুক ও SEO', role_en: 'Script & SEO' },
      { catId: 'cap-image-visual', role_bn: 'থাম্বনেইল ও ভিজ্যুয়াল', role_en: 'Thumbnails & Visuals' },
      { catId: 'cap-voice-speech', role_bn: 'ভয়েসওভার ও ডাবিং', role_en: 'Voiceover & Dubbing' },
      { catId: 'cap-audio-music', role_bn: 'SFX ও ব্যাকগ্রাউন্ড মিউজিক', role_en: 'SFX & Music' },
      { catId: 'cap-video', role_bn: 'বি-রোল ও ভিডিও এডিটিং', role_en: 'Video & Editing' },
      { catId: 'cap-3d-cgi', role_bn: '3D দৃশ্য ও মডেল', role_en: '3D & CGI' },
      { catId: 'cap-animation-motion', role_bn: 'মোশন গ্রাফিক্স ও ইন্ট্রো', role_en: 'Animation' },
      { catId: 'cap-automation-agents', role_bn: 'পাবলিশিং ও রিপার্পাস', role_en: 'Automation' },
    ],
  },
  {
    id: 'proj-startup',
    label_bn: 'একটি ডিজিটাল বিজনেস ও ওয়েবসাইট',
    label_en: 'A Digital Business & Website Launch',
    nodes: [
      { catId: 'cap-research-knowledge', role_bn: 'মার্কেট ও গ্রাহক গবেষণা', role_en: 'Market Research' },
      { catId: 'cap-text-language', role_bn: 'ব্র্যান্ড কপি ও ল্যান্ডিং পেজ', role_en: 'Brand Copy' },
      { catId: 'cap-design-uiux', role_bn: 'UI/UX ও ওয়্যারফ্রেম', role_en: 'UI/UX Design' },
      { catId: 'cap-coding-software', role_bn: 'কোডিং ও ওয়েব ডেভেলপমেন্ট', role_en: 'Web Coding' },
      { catId: 'cap-image-visual', role_bn: 'লোগো ও প্রোডাক্ট ছবি', role_en: 'Brand Visuals' },
      { catId: 'cap-business-marketing', role_bn: 'বিজ্ঞাপন ও ফানেল', role_en: 'Marketing' },
      { catId: 'cap-customer-support', role_bn: '২৪/৭ সাপোর্ট অ্যাসিস্ট্যান্ট', role_en: 'Support Bot' },
      { catId: 'cap-data-analytics', role_bn: 'কনভার্সন ও সেলস অ্যানালিটিক্স', role_en: 'Analytics' },
      { catId: 'cap-security-governance', role_bn: 'নিরাপত্তা ও প্রাইভেসি চেক', role_en: 'Security' },
    ],
  },
];

export function LearningHubSection({
  lang,
  onOpenCategory,
  onOpenWorkflow,
}: LearningHubSectionProps) {
  const [activeTab, setActiveTab] = useState<HubTab>('path');
  const [selectedProjectId, setSelectedProjectId] = useState(CONNECTED_PROJECTS[0].id);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const activeProject =
    CONNECTED_PROJECTS.find((p) => p.id === selectedProjectId) || CONNECTED_PROJECTS[0];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return AI_GLOSSARY;
    return AI_GLOSSARY.filter(
      (g) =>
        g.term_en.toLowerCase().includes(q) ||
        g.term_bn.toLowerCase().includes(q) ||
        g.definition.bn.toLowerCase().includes(q) ||
        g.definition.en.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const hubTabs: { id: HubTab; label_bn: string; label_en: string; icon: typeof Compass }[] = [
    { id: 'path', label_bn: 'শুরু থেকে শিখুন (৫ ধাপ)', label_en: 'Learning Path', icon: GraduationCap },
    { id: 'glossary', label_bn: 'AI শব্দকোষ (Glossary)', label_en: 'AI Glossary', icon: BookOpen },
    { id: 'goals', label_bn: 'আমি কী করতে চাই?', label_en: 'Goal Discovery', icon: Compass },
    { id: 'connected', label_bn: 'একটি কাজ, অনেক AI বিভাগ', label_en: 'Connected AI Map', icon: Network },
  ];

  return (
    <section id="learning-hub" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap gap-2 pb-4 border-b border-emerald-900/10 dark:border-emerald-500/20 mb-6">
          {hubTabs.map(({ id, label_bn, label_en, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all inline-flex items-center gap-2 cursor-pointer ${
                  active
                    ? 'bg-[#053B2C] dark:bg-emerald-500 text-white dark:text-[#04241A] border-[#053B2C] dark:border-emerald-400'
                    : 'bg-white dark:bg-[#091F18] text-[#064E3B] dark:text-emerald-100 border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{lang === 'bn' ? label_bn : label_en}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: 5-STAGE LEARNING PATH */}
        {activeTab === 'path' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEARNING_PATH_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="p-5 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#15803D] dark:text-emerald-400 mb-2">
                    <span className="font-bold">
                      {lang === 'bn' ? `ধাপ ০${stage.stageNumber}` : `Stage 0${stage.stageNumber}`}
                    </span>
                    <span className="text-emerald-900/55 dark:text-emerald-300/60">
                      {stage.level}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white">
                    {lang === 'bn' ? stage.title_bn : stage.title_en}
                  </h3>
                  <p className="text-xs text-emerald-950/75 dark:text-emerald-100/75 mt-2 leading-relaxed">
                    {lang === 'bn' ? stage.description.bn : stage.description.en}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {stage.focus_topics.map((ft, i) => (
                      <li
                        key={i}
                        className="text-xs text-emerald-950/80 dark:text-emerald-100/80 flex items-start gap-1.5"
                      >
                        <span className="text-[#16A34A]">•</span>
                        <span>{lang === 'bn' ? ft.bn : ft.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-emerald-900/10 dark:border-emerald-500/15 space-y-1.5">
                  {stage.recommended_ids.map((id) => {
                    const cat = getCategoryById(id);
                    if (!cat) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onOpenCategory(cat)}
                        className="w-full text-left text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline flex items-center justify-between gap-1 cursor-pointer"
                      >
                        <span className="truncate">
                          {lang === 'bn' ? cat.title_bn : cat.title_en}
                        </span>
                        <ArrowUpRight className="w-3 h-3 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* TAB 2: AI GLOSSARY */}
        {activeTab === 'glossary' && (
          <div>
            <div className="relative max-w-md mb-5">
              <Search className="w-4 h-4 text-emerald-700/60 dark:text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                aria-label={lang === 'bn' ? 'AI শব্দকোষ খুঁজুন' : 'Search AI glossary'}
                placeholder={
                  lang === 'bn'
                    ? 'শব্দ খুঁজুন (যেমন: LLM, Prompt, RAG, Agent)...'
                    : 'Search terms (e.g., LLM, Prompt, RAG, Agent)...'
                }
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#053B2C] dark:text-emerald-50 placeholder:text-emerald-900/45 focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGlossary.map((item) => (
                <article
                  key={item.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white">
                        {item.term_en}
                      </h3>
                      <span className="text-[11px] font-mono font-semibold text-[#15803D] dark:text-emerald-400">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-emerald-900/60 dark:text-emerald-300/65 mt-0.5">
                      {item.term_bn}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-100/80 mt-2.5 leading-relaxed">
                      {lang === 'bn' ? item.definition.bn : item.definition.en}
                    </p>
                    <p className="text-xs text-emerald-900/65 dark:text-emerald-200/70 mt-2">
                      <span className="font-bold text-[#053B2C] dark:text-white">
                        {lang === 'bn' ? 'উদাহরণ: ' : 'Example: '}
                      </span>
                      {lang === 'bn' ? item.example.bn : item.example.en}
                    </p>
                  </div>

                  {item.related_category_ids.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-emerald-900/10 dark:border-emerald-500/15 flex flex-wrap gap-2">
                      {item.related_category_ids.map((id) => {
                        const cat = getCategoryById(id);
                        if (!cat) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onOpenCategory(cat)}
                            className="text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                          >
                            <span>{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GOAL DISCOVERY */}
        {activeTab === 'goals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GOAL_DISCOVERY_ITEMS.map((goal) => (
              <div
                key={goal.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white">
                    “{lang === 'bn' ? goal.goal_bn : goal.goal_en}”
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-950/75 dark:text-emerald-100/75 mt-2 leading-relaxed">
                    {lang === 'bn' ? goal.summary.bn : goal.summary.en}
                  </p>
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold text-emerald-900/60 dark:text-emerald-300/70 mb-2">
                      {lang === 'bn' ? 'প্রয়োজনীয় AI বিভাগসমূহ:' : 'Recommended AI Categories:'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {goal.recommended_category_ids.map((id) => {
                        const cat = getCategoryById(id);
                        if (!cat) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onOpenCategory(cat)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#F3FAF5] dark:bg-[#0B231B] border border-emerald-900/12 text-[#053B2C] dark:text-emerald-100 hover:border-[#16A34A] cursor-pointer"
                          >
                            <span>{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
                            <ArrowUpRight className="w-3 h-3 text-[#16A34A]" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {goal.recommended_workflow_id && (
                  <button
                    type="button"
                    onClick={() => onOpenWorkflow(goal.recommended_workflow_id!)}
                    className="mt-5 pt-3 border-t border-emerald-900/10 dark:border-emerald-500/15 inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'bn'
                        ? 'ধাপে ধাপে সম্পূর্ণ ওয়ার্কফ্লো খুলুন →'
                        : 'Open Step-by-Step Workflow →'}
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: CONNECTED KNOWLEDGE VISUALIZER */}
        {activeTab === 'connected' && (
          <div className="p-6 rounded-2xl bg-[#F3FAF5] dark:bg-[#081F18] border border-emerald-900/12 dark:border-emerald-500/20">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-lg font-extrabold text-[#053B2C] dark:text-white">
                  {lang === 'bn'
                    ? 'একটি বাস্তব কাজ কীভাবে বহু AI বিভাগকে একসাথে যুক্ত করে'
                    : 'How One Real Project Connects Multiple AI Capabilities'}
                </h3>
                <p className="text-xs text-emerald-900/65 dark:text-emerald-200/70 mt-0.5">
                  {lang === 'bn'
                    ? 'যেকোনো সংযুক্ত নোডে ক্লিক করে সরাসরি সেই AI বিভাগের বিস্তারিত গাইড পড়ুন।'
                    : 'Click any connected capability node to jump straight to its full guide.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {CONNECTED_PROJECTS.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedProjectId(proj.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedProjectId === proj.id
                        ? 'bg-[#053B2C] text-white border-[#053B2C]'
                        : 'bg-white dark:bg-[#0B231B] text-[#064E3B] dark:text-emerald-100 border-emerald-900/15'
                    }`}
                  >
                    {lang === 'bn' ? proj.label_bn : proj.label_en}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="px-6 py-4 rounded-2xl atlas-deep-green-card border-2 border-emerald-300/60 text-white text-center shadow-lg max-w-md">
                <p className="text-[11px] font-mono text-emerald-200">
                  {lang === 'bn' ? 'কেন্দ্রীয় প্রজেক্ট' : 'Central Project'}
                </p>
                <p className="text-base font-extrabold mt-0.5">
                  {lang === 'bn' ? activeProject.label_bn : activeProject.label_en}
                </p>
              </div>

              <div aria-hidden="true" className="w-0.5 h-7 bg-[#16A34A]/60" />

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeProject.nodes.map((node, idx) => {
                  const cat = getCategoryById(node.catId);
                  if (!cat) return null;
                  return (
                    <button
                      key={node.catId}
                      type="button"
                      onClick={() => onOpenCategory(cat)}
                      className="p-4 rounded-xl bg-white dark:bg-[#0B231B] border border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A] text-left transition-all group flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <span className="font-mono tabular-nums text-[11px] font-bold text-[#15803D] dark:text-emerald-400">
                          {String(idx + 1).padStart(2, '0')} ·{' '}
                          {lang === 'bn' ? node.role_bn : node.role_en}
                        </span>
                        <p className="text-sm font-extrabold text-[#053B2C] dark:text-white group-hover:text-[#16A34A] mt-1">
                          {lang === 'bn' ? cat.title_bn : cat.title_en}
                        </p>
                        <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 mt-0.5 line-clamp-1">
                          {lang === 'bn' ? cat.short_description.bn : cat.short_description.en}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-emerald-700/50 group-hover:text-[#16A34A] shrink-0 mt-1" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
