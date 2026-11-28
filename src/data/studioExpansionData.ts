export const FACEBOOK_PAGE_URL = 'https://www.facebook.com/61571396045260';
export const YOUTUBE_CHANNEL_SUBSCRIBE_URL =
  'https://www.youtube.com/@Rayhanaistudio?sub_confirmation=1';
export const FACEBOOK_MESSENGER_URL = 'https://m.me/61571396045260';
export const PDF_UNLOCK_STORAGE_KEY = 'rayhan_pdf_unlocked_v1';

// ── STEP 4: 18 FREE AI TOOLS WITH EXACT LIMITS ─────────────────────────────
export interface FreeAiToolItem {
  id: string;
  name: string;
  task_bn: string;
  task_en: string;
  freeLimit_bn: string;
  freeLimit_en: string;
  url: string;
  domain: string;
  brandColor: string;
  note_bn?: string;
}

export const FREE_TOOLS_SHOWCASE: FreeAiToolItem[] = [
  {
    id: 'free-hailuo',
    name: 'Hailuo',
    task_bn: 'রিয়েলিস্টিক ভিডিও',
    task_en: 'Realistic Video',
    freeLimit_bn: 'দিনে ১০০ ক্রেডিট ফ্রি',
    freeLimit_en: '100 credits/day free',
    url: 'https://hailuoai.video',
    domain: 'hailuoai.video',
    brandColor: '#D97706',
  },
  {
    id: 'free-kling',
    name: 'Kling 3.0',
    task_bn: 'সিনেমাটিক ভিডিও',
    task_en: 'Cinematic Video',
    freeLimit_bn: 'দিনে ৬৬ ক্রেডিট ফ্রি',
    freeLimit_en: '66 credits/day free',
    url: 'https://klingai.com',
    domain: 'klingai.com',
    brandColor: '#0F766E',
  },
  {
    id: 'free-wan',
    name: 'Wan 2.2',
    task_bn: 'ওপেন-সোর্স ভিডিও',
    task_en: 'Open-Source Video',
    freeLimit_bn: 'সম্পূর্ণ ফ্রি, ওয়াটারমার্ক নেই',
    freeLimit_en: '100% free, no watermark',
    url: 'https://wan.video',
    domain: 'wan.video',
    brandColor: '#065F46',
  },
  {
    id: 'free-vidu',
    name: 'Vidu Q3',
    task_bn: 'স্টোরিবোর্ড ভিডিও',
    task_en: 'Storyboard Video',
    freeLimit_bn: 'দিনে ৪০ ক্রেডিট ফ্রি',
    freeLimit_en: '40 credits/day free',
    url: 'https://www.vidu.com',
    domain: 'vidu.com',
    brandColor: '#B45309',
  },
  {
    id: 'free-pixverse',
    name: 'PixVerse',
    task_bn: 'সোশ্যাল ভিডিও',
    task_en: 'Social Video',
    freeLimit_bn: 'দিনে ৫০ ক্রেডিট ফ্রি',
    freeLimit_en: '50 credits/day free',
    url: 'https://pixverse.ai',
    domain: 'pixverse.ai',
    brandColor: '#D97706',
  },
  {
    id: 'free-veo-flow',
    name: 'Veo (Flow)',
    task_bn: 'সাউন্ডসহ ভিডিও',
    task_en: 'Video with Native Audio',
    freeLimit_bn: 'দিনে ৫০ ক্রেডিট ফ্রি',
    freeLimit_en: '50 credits/day free',
    url: 'https://labs.google/fx/tools/flow',
    domain: 'labs.google',
    brandColor: '#0F766E',
  },
  {
    id: 'free-pika',
    name: 'Pika',
    task_bn: 'ছবি থেকে ভিডিও',
    task_en: 'Image to Video',
    freeLimit_bn: 'মাসে ৮০ ক্রেডিট ফ্রি',
    freeLimit_en: '80 credits/month free',
    url: 'https://pika.art',
    domain: 'pika.art',
    brandColor: '#1E293B',
  },
  {
    id: 'free-runway',
    name: 'Runway',
    task_bn: 'প্রো ভিডিও',
    task_en: 'Pro Video',
    freeLimit_bn: 'এককালীন ১২৫ ক্রেডিট ফ্রি',
    freeLimit_en: '125 one-time free credits',
    url: 'https://runwayml.com',
    domain: 'runwayml.com',
    brandColor: '#0D9488',
  },
  {
    id: 'free-ltx',
    name: 'LTX Studio',
    task_bn: 'সিন কন্ট্রোল ভিডিও',
    task_en: 'Scene-Control Video',
    freeLimit_bn: 'এককালীন ৮০০ ক্রেডিট ফ্রি',
    freeLimit_en: '800 one-time free credits',
    url: 'https://ltx.studio',
    domain: 'ltx.studio',
    brandColor: '#D97706',
  },
  {
    id: 'free-lumen5',
    name: 'Lumen5',
    task_bn: 'লেখা থেকে ভিডিও',
    task_en: 'Text to Video',
    freeLimit_bn: 'মাসে ৫ ভিডিও ফ্রি',
    freeLimit_en: '5 videos/month free',
    url: 'https://lumen5.com',
    domain: 'lumen5.com',
    brandColor: '#0F766E',
  },
  {
    id: 'free-fliki',
    name: 'Fliki',
    task_bn: 'ফেসলেস ভিডিও',
    task_en: 'Faceless Video',
    freeLimit_bn: 'মাসে ৩ ক্রেডিট ফ্রি',
    freeLimit_en: '3 credits/month free',
    url: 'https://fliki.ai',
    domain: 'fliki.ai',
    brandColor: '#B45309',
  },
  {
    id: 'free-capcut',
    name: 'CapCut',
    task_bn: 'স্ক্রিপ্ট থেকে ভিডিও',
    task_en: 'Script to Video',
    freeLimit_bn: 'ফ্রি এক্সপোর্টে ওয়াটারমার্ক নেই',
    freeLimit_en: 'No watermark on free export',
    url: 'https://www.capcut.com',
    domain: 'capcut.com',
    brandColor: '#1E293B',
  },
  {
    id: 'free-yt-create',
    name: 'YouTube Create',
    task_bn: 'ভিডিও এডিট',
    task_en: 'Mobile Video Edit',
    freeLimit_bn: 'সম্পূর্ণ ফ্রি, Gemini Omni ফ্রি',
    freeLimit_en: '100% free with Gemini Omni',
    url: 'https://play.google.com/store/apps/details?id=com.google.android.apps.youtube.producer',
    domain: 'youtube.com',
    brandColor: '#B91C1C',
  },
  {
    id: 'free-ig-edits',
    name: 'Instagram Edits',
    task_bn: 'রিলস এডিট',
    task_en: 'Reels Editor',
    freeLimit_bn: 'সম্পূর্ণ ফ্রি',
    freeLimit_en: '100% free',
    url: 'https://www.instagram.com',
    domain: 'instagram.com',
    brandColor: '#D97706',
    note_bn: 'অ্যাপ স্টোর / প্লে স্টোরে "Instagram Edits" লিখে খুঁজুন',
  },
  {
    id: 'free-chat-suite',
    name: 'ChatGPT, Claude, Gemini, DeepSeek',
    task_bn: 'লেখা ও আইডিয়া',
    task_en: 'Writing & Ideas',
    freeLimit_bn: 'ফ্রি প্ল্যান আছে',
    freeLimit_en: 'Free tier available',
    url: 'https://chatgpt.com',
    domain: 'chatgpt.com',
    brandColor: '#0F766E',
  },
  {
    id: 'free-notebooklm',
    name: 'NotebookLM',
    task_bn: 'রিসার্চ',
    task_en: 'Research',
    freeLimit_bn: 'সম্পূর্ণ ফ্রি',
    freeLimit_en: '100% free',
    url: 'https://notebooklm.google.com',
    domain: 'notebooklm.google.com',
    brandColor: '#065F46',
  },
  {
    id: 'free-ai-studio',
    name: 'Google AI Studio',
    task_bn: 'Gemini API ও প্রম্পট টেস্ট',
    task_en: 'Gemini API & Prompt Test',
    freeLimit_bn: 'সম্পূর্ণ ফ্রি',
    freeLimit_en: '100% free',
    url: 'https://aistudio.google.com',
    domain: 'aistudio.google.com',
    brandColor: '#D97706',
  },
  {
    id: 'free-canva',
    name: 'Canva',
    task_bn: 'ডিজাইন',
    task_en: 'Design',
    freeLimit_bn: 'ফ্রি প্ল্যান আছে',
    freeLimit_en: 'Free plan available',
    url: 'https://www.canva.com',
    domain: 'canva.com',
    brandColor: '#0D9488',
  },
];

// ── STEP 3: 11-ROW TOOL COMPARISON TABLE ───────────────────────────────────
export interface ToolComparisonRow {
  id: string;
  task_bn: string;
  task_en: string;
  bestTool: string;
  bestToolUrl: string;
  whyBest_bn: string;
  whyBest_en: string;
  freeTier_bn: string;
  freeTier_en: string;
}

export const TOOL_COMPARISON_ROWS: ToolComparisonRow[] = [
  {
    id: 'cmp-veo-flow',
    task_bn: 'রিয়েলিস্টিক ছোট ভিডিও (সাউন্ডসহ)',
    task_en: 'Realistic Short Video (with Audio)',
    bestTool: 'Veo 3.1 (Flow)',
    bestToolUrl: 'https://labs.google/fx/tools/flow',
    whyBest_bn: 'ভিডিও আর অডিও একসাথে বানায়',
    whyBest_en: 'Generates video and native audio together',
    freeTier_bn: 'ফ্রি: দিনে ৫০ ক্রেডিট',
    freeTier_en: 'Free: 50 credits/day',
  },
  {
    id: 'cmp-gemini-omni',
    task_bn: 'আসল ফুটেজ এডিট (লেখা দিয়ে বদলানো)',
    task_en: 'Edit Real Footage by Text',
    bestTool: 'Gemini Omni 1.2 Flash',
    bestToolUrl: 'https://labs.google/fx/tools/flow',
    whyBest_bn: 'নিজের তোলা ভিডিও বদলে দেয়, ক্যারেক্টার একই থাকে',
    whyBest_en: 'Transforms your real footage while keeping character consistency',
    freeTier_bn: 'YouTube Create-এ ফ্রি',
    freeTier_en: 'Free in YouTube Create',
  },
  {
    id: 'cmp-kling',
    task_bn: 'লম্বা ভিডিও, অনেক শট',
    task_en: 'Longer Multi-Shot Video',
    bestTool: 'Kling 3.0',
    bestToolUrl: 'https://klingai.com',
    whyBest_bn: '৩–১৫ সেকেন্ড, একসাথে ৬ শট',
    whyBest_en: '3–15 seconds, up to 6 connected shots',
    freeTier_bn: 'ফ্রি: দিনে ৬৬ ক্রেডিট',
    freeTier_en: 'Free: 66 credits/day',
  },
  {
    id: 'cmp-runway',
    task_bn: 'নিজের ছবি অ্যানিমেট করা',
    task_en: 'Animate Your Own Photos',
    bestTool: 'Runway Gen-4.5',
    bestToolUrl: 'https://runwayml.com',
    whyBest_bn: 'ক্যামেরা কন্ট্রোল, রেফারেন্স ছবি',
    whyBest_en: 'Precise camera control & reference image lock',
    freeTier_bn: 'এককালীন ১২৫ ক্রেডিট ফ্রি',
    freeTier_en: '125 one-time free credits',
  },
  {
    id: 'cmp-hailuo',
    task_bn: 'ফিজিক্স-সঠিক মোশন',
    task_en: 'Physics-Accurate Motion',
    bestTool: 'Hailuo (MiniMax)',
    bestToolUrl: 'https://hailuoai.video',
    whyBest_bn: 'বাস্তব মুভমেন্ট সবচেয়ে ভালো',
    whyBest_en: 'Most natural real-world human & object motion',
    freeTier_bn: 'ফ্রি: দিনে ১০০ ক্রেডিট',
    freeTier_en: 'Free: 100 credits/day',
  },
  {
    id: 'cmp-fliki',
    task_bn: 'ফেসলেস চ্যানেল দ্রুত',
    task_en: 'Fast Faceless Channel Videos',
    bestTool: 'Fliki',
    bestToolUrl: 'https://fliki.ai',
    whyBest_bn: 'স্ক্রিপ্ট দিলেই ভিডিও+ভয়েস',
    whyBest_en: 'Turns scripts directly into voice + visual videos',
    freeTier_bn: 'মাসে ৩ ক্রেডিট ফ্রি',
    freeTier_en: '3 credits/month free',
  },
  {
    id: 'cmp-higgsfield',
    task_bn: 'প্রোডাক্ট অ্যাড',
    task_en: 'Commercial Product Ads',
    bestTool: 'Higgsfield',
    bestToolUrl: 'https://higgsfield.ai',
    whyBest_bn: 'Crash Zoom, 360 Orbit প্রিসেট',
    whyBest_en: 'Crash Zoom & 360 Orbit cinema presets',
    freeTier_bn: 'ট্রায়াল ক্রেডিট',
    freeTier_en: 'Trial credits',
  },
  {
    id: 'cmp-avatar',
    task_bn: 'AI অ্যাভাটার প্রেজেন্টেশন',
    task_en: 'AI Avatar Presentations',
    bestTool: 'HeyGen / Synthesia',
    bestToolUrl: 'https://www.heygen.com',
    whyBest_bn: 'লিপ-সিঙ্ক, ১৪০+ ভাষা',
    whyBest_en: 'Studio lip-sync in 140+ languages',
    freeTier_bn: 'ফ্রি ট্রায়াল',
    freeTier_en: 'Free trial',
  },
  {
    id: 'cmp-opusclip',
    task_bn: 'লং ভিডিও থেকে শর্টস',
    task_en: 'Long Video to Shorts',
    bestTool: 'OpusClip',
    bestToolUrl: 'https://www.opus.pro',
    whyBest_bn: 'ভাইরাল স্কোরসহ অটো-ক্লিপ',
    whyBest_en: 'Auto-clipping with AI viral score',
    freeTier_bn: 'ফ্রি প্ল্যান',
    freeTier_en: 'Free plan',
  },
  {
    id: 'cmp-firefly',
    task_bn: 'কমার্শিয়াল-সেফ ছবি',
    task_en: 'Commercial-Safe Images',
    bestTool: 'Adobe Firefly',
    bestToolUrl: 'https://firefly.adobe.com',
    whyBest_bn: 'কপিরাইট ঝামেলা নেই',
    whyBest_en: 'Trained on licensed data, copyright-safe',
    freeTier_bn: 'ফ্রি প্ল্যান',
    freeTier_en: 'Free plan',
  },
  {
    id: 'cmp-wan',
    task_bn: 'ওপেন-সোর্স, ওয়াটারমার্ক ছাড়া',
    task_en: 'Open-Source, No Watermark',
    bestTool: 'Wan 2.2',
    bestToolUrl: 'https://wan.video',
    whyBest_bn: 'নিজের কম্পিউটারে চলে',
    whyBest_en: 'Runs locally or online with zero watermark',
    freeTier_bn: 'সম্পূর্ণ ফ্রি',
    freeTier_en: '100% free',
  },
];

// ── STEP 2: 6-STEP FACELESS YOUTUBE AUTOMATION COURSE ──────────────────────
export interface FacelessCourseStep {
  id: string;
  stepNumber: number;
  title_bn: string;
  title_en: string;
  toolName: string;
  toolUrl: string;
  duration_bn: string;
  duration_en: string;
  action_bn: string;
  action_en: string;
  readyPrompt: string;
}

export const FACELESS_YT_STEPS: FacelessCourseStep[] = [
  {
    id: 'faceless-1',
    stepNumber: 1,
    title_bn: 'নিশ বেছে নাও',
    title_en: 'Pick a Winning Niche',
    toolName: 'ChatGPT',
    toolUrl: 'https://chatgpt.com',
    duration_bn: '২০ মিনিট',
    duration_en: '20 min',
    action_bn: 'কম প্রতিযোগিতা কিন্তু বেশি ভিউ আসে এমন ১০টি বাংলা ফেসলেস নিশ বাছাই করো এবং আয়ের মডেল ঠিক করো।',
    action_en: 'Find 10 low-competition, high-view Bengali faceless channel niches with clear monetization paths.',
    readyPrompt:
      'তুমি একজন YouTube নিশ এক্সপার্ট। বাংলাদেশের দর্শকদের জন্য ১০টি ফেসলেস চ্যানেলের নিশ দাও যেখানে প্রতিযোগিতা কম কিন্তু ভিউ বেশি। প্রতিটার জন্য মাসে কত ভিডিও লাগবে আর কীভাবে আয় হবে, লিখে দাও।',
  },
  {
    id: 'faceless-2',
    stepNumber: 2,
    title_bn: 'স্ক্রিপ্ট লেখো',
    title_en: 'Write Retention Script',
    toolName: 'Claude',
    toolUrl: 'https://claude.ai',
    duration_bn: '৩০ মিনিট',
    duration_en: '30 min',
    action_bn: 'সহজ বাংলায় ছোট বাক্যে ৮ মিনিটের ধরে রাখার মতো স্ক্রিপ্ট লেখো—শুরুতেই ৫ সেকেন্ডের শক্ত হুক রাখো।',
    action_en: 'Write an engaging 8-minute retention script in crisp Bangla with a strong 5-second opening hook.',
    readyPrompt:
      'এই টপিকে ৮ মিনিটের একটা ফেসলেস YouTube ভিডিওর স্ক্রিপ্ট লেখো। সহজ বাংলায়, ছোট বাক্যে, প্রথম ৫ সেকেন্ডে শক্ত হুক থাকবে, মাঝে ২টা চমকপ্রদ তথ্য থাকবে, শেষে সাবস্ক্রাইব করতে বলবে।',
  },
  {
    id: 'faceless-3',
    stepNumber: 3,
    title_bn: 'ভয়েসওভার',
    title_en: 'Natural AI Voiceover',
    toolName: 'ElevenLabs',
    toolUrl: 'https://elevenlabs.io',
    duration_bn: '২০ মিনিট',
    duration_en: '20 min',
    action_bn: 'বাংলা ন্যাচারাল ভয়েসে স্ক্রিপ্টের অডিও বানাও, ভয়েস ক্লোনিং নয় — ফ্রি ভয়েস ব্যবহার করো।',
    action_en: 'Generate natural Bangla narration using built-in free voices (no paid voice cloning required).',
    readyPrompt:
      'ElevenLabs Multilingual v2 ব্যবহার করুন → ফ্রি লাইব্রেরি থেকে পরিষ্কার ন্যাচারাল ভয়েস সিলেক্ট করুন → Stability: 45%, Similarity: 75%, Style: 20% সেট করে প্রতি প্যারাগ্রাফের মাঝে কমা ও দাঁড়ি দিয়ে MP3 এক্সপোর্ট করুন।',
  },
  {
    id: 'faceless-4',
    stepNumber: 4,
    title_bn: 'ভিজ্যুয়াল বানাও',
    title_en: 'Generate Visuals & B-Roll',
    toolName: 'Fliki / InVideo AI / Pictory',
    toolUrl: 'https://fliki.ai',
    duration_bn: '৩০ মিনিট',
    duration_en: '30 min',
    action_bn: 'স্ক্রিপ্ট দিলেই স্টক ফুটেজ আর AI ভিজ্যুয়ালসহ ভিডিও বানিয়ে নাও।',
    action_en: 'Paste your script to auto-build stock footage and AI visuals synced to every scene.',
    readyPrompt:
      'Create a 16:9 faceless YouTube video from this script using cinematic B-roll stock clips and AI visuals. Change visual scene every 4-6 seconds, use subtle slow zoom transitions, and keep clean moody color grading.',
  },
  {
    id: 'faceless-5',
    stepNumber: 5,
    title_bn: 'এডিট ও ক্যাপশন',
    title_en: 'Edit & Viral Captions',
    toolName: 'CapCut / Captions',
    toolUrl: 'https://www.capcut.com',
    duration_bn: '২০ মিনিট',
    duration_en: '20 min',
    action_bn: 'অটো-ক্যাপশন, হুক টেক্সট, জাম্প কাট — ফোনেই করা যায়।',
    action_en: 'Add auto-captions, opening hook text, and crisp jump cuts right from your phone.',
    readyPrompt:
      'এডিট চেকলিস্ট: ১) প্রথম ৩ সেকেন্ডে বড় বাংলা হুক টেক্সট + সাউন্ড ইফেক্ট (Whoosh)। ২) অডিওর নীরব অংশ (Silence) জাম্প কাট দিয়ে বাদ দিন। ৩) ব্যাকগ্রাউন্ড মিউজিক -22dB রাখুন। ৪) 1080p 30fps-এ ওয়াটারমার্ক ছাড়া এক্সপোর্ট করুন।',
  },
  {
    id: 'faceless-6',
    stepNumber: 6,
    title_bn: 'আপলোড ও অটো-পোস্ট',
    title_en: 'Upload & Auto-Schedule',
    toolName: 'YouTube Studio + Buffer',
    toolUrl: 'https://buffer.com',
    duration_bn: '১৫ মিনিট',
    duration_en: '15 min',
    action_bn: 'থাম্বনেইল (Canva), টাইটেল, ডেসক্রিপশন, শিডিউল — সপ্তাহে ৩ ভিডিওর রুটিন।',
    action_en: 'Design high-CTR thumbnail in Canva, optimize title/description, and schedule 3 videos/week.',
    readyPrompt:
      'এই YouTube ভিডিওর টপিকের জন্য ৫টি হাই-CTR বাংলা টাইটেল (৬০ অক্ষরের মধ্যে), ৩টি Canva থাম্বনেইল টেক্সট আইডিয়া (সর্বোচ্চ ৩ শব্দ), SEO ডেসক্রিপশন এবং ১৫টি ট্যাগ লিখে দাও।',
  },
];

// ── STEP 6: 50 VIRAL HOOKS (5 CATEGORIES × 10) + 5 CAPTION TEMPLATES ───────
export interface ViralHookCategory {
  id: string;
  label_bn: string;
  label_en: string;
  hooks: string[];
}

export const VIRAL_HOOK_CATEGORIES: ViralHookCategory[] = [
  {
    id: 'curiosity',
    label_bn: 'কৌতূহল (১০টি)',
    label_en: 'Curiosity (10)',
    hooks: [
      'এই একটা জিনিস ৯৯% মানুষ জানে না...',
      'ভিডিওটা শেষ পর্যন্ত দেখো, শেষে চমক আছে',
      'আমি নিজে চেষ্টা করে দেখলাম, ফলাফল অবিশ্বাস্য',
      'সবাই এটা ভুলভাবে ব্যবহার করছে, আসল নিয়মটা দেখো...',
      'মাত্র ১টা সেটিংস বদলে দেখো কী ঘটে!',
      'গোপন এই AI টুলটার কথা কেউ তোমাকে বলবে না...',
      'বিশ্বাস না হলে নিজের চোখেই দেখো মাত্র ৩০ সেকেন্ডে',
      'প্রথমে আমিও ভেবেছিলাম এটা কাজ করবে না, কিন্তু...',
      'তুমি কি জানো এই ফ্রি টুলটা দিয়ে কী বানানো যায়?',
      'এটা দেখার পর তোমার কাজ করার ধরনই বদলে যাবে',
    ],
  },
  {
    id: 'pain-fear',
    label_bn: 'সমস্যা/ভয় (১০টি)',
    label_en: 'Problem / Fear (10)',
    hooks: [
      'তোমার ভিডিও ভাইরাল হচ্ছে না কেন জানো?',
      'এই ভুলটা করলে তোমার চ্যানেল আর বাড়বে না',
      'এখনো যদি AI না শেখো, ৬ মাস পর অনেক পিছিয়ে পড়বে',
      'সারাদিন এডিট করেও ভিউ ২০০-তে আটকে আছে? কারণটা শোনো',
      'এই ৩টা ভুলের জন্যই তোমার রিলস কেউ ৩ সেকেন্ডের বেশি দেখে না',
      'টাকা দিয়ে টুল কিনছো? অথচ এর সেরা ফ্রি বিকল্প তোমার হাতেই আছে',
      'ভুল প্রম্পট লেখার কারণেই তোমার AI ছবি নকল মনে হয়',
      'সাবধান! এই সেটিংসটা বন্ধ না করলে ভিডিওর কোয়ালিটি নষ্ট হবে',
      'কেন তোমার কনটেন্টে কমেন্ট আসে না? আসল সমস্যাটা এখানে',
      'সময় নষ্ট করা বন্ধ করো — এই একটা কাজ আজই বদলে ফেলো',
    ],
  },
  {
    id: 'money-income',
    label_bn: 'টাকা/আয় (১০টি)',
    label_en: 'Money / Income (10)',
    hooks: [
      'টাকা ছাড়াই এই কাজটা শিখে নাও',
      'ফোন দিয়েই মাসে আয় করার ৩টা রাস্তা',
      'এক টাকাও খরচ না করে নিজের ফেসলেস চ্যানেল শুরু করো',
      'ক্লায়েন্টরা এই ১টা AI অ্যাডের জন্য হাজার হাজার টাকা দেয়',
      'বসে না থেকে দিনে মাত্র ১ ঘণ্টা AI দিয়ে এই স্কিলটা শেখো',
      'ল্যাপটপ লাগবে না — শুধু স্মার্টফোন আর ফ্রি AI দিয়েই কাজ শুরু',
      'দামি স্টুডিও ছাড়াই প্রোডাক্ট অ্যাড বানিয়ে ক্লায়েন্ট ধরার উপায়',
      '২০২৬ সালে যে ৩টা AI স্কিল জানলে কাজের অভাব হবে না',
      'একটা লং ভিডিও থেকেই ৫টা আয়ের কনটেন্ট বানানোর ফর্মুলা',
      'ফ্রিতে শুরু করো, প্রথম ১০টা প্রজেক্ট দিয়েই পোর্টফোলিও বানিয়ে ফেলো',
    ],
  },
  {
    id: 'easy-solution',
    label_bn: 'সহজ সমাধান (১০টি)',
    label_en: 'Easy Solution (10)',
    hooks: [
      '৩০ সেকেন্ডে এই কাজটা শিখে নাও',
      'এক ক্লিকেই পুরো ভিডিও বানিয়ে ফেলো',
      'ক্যামেরার সামনে না এসেই প্রফেশনাল ভিডিও বানানোর সহজ উপায়',
      'ইংরেজি কম জানলেও এই ১টা প্রম্পট ফর্মুলায় সেরা রেজাল্ট পাবে',
      'ঘণ্টার কাজ এখন হবে মাত্র ২ মিনিটে — পুরো স্টেপ দেখো',
      'যেকোনো সাধারণ ছবিকে সিনেমার মতো ভিডিও বানাও একদম ফ্রিতে',
      'স্ক্রিপ্ট, ভয়েস আর এডিট — সব হবে এই ৩টা ফ্রি টুলে',
      'নতুনদের জন্য সবচেয়ে সহজ AI ওয়ার্কফ্লো, আজই শুরু করো',
      'জটিল সফটওয়্যার লাগবে না — ফোনেই অটো-ক্যাপশন আর এডিট',
      'এই ১টা শর্টকাট জানলে তোমার প্রতিদিন ২ ঘণ্টা সময় বাঁচবে',
    ],
  },
  {
    id: 'story',
    label_bn: 'গল্প (১০টি)',
    label_en: 'Storytelling (10)',
    hooks: [
      'গতকাল আমার সাথে যা হলো...',
      'একটা ছোট্ট ভুল আমার জীবন বদলে দিল',
      'শূন্য থেকে শুরু করে প্রথম ভাইরাল ভিডিওর গল্পটা শোনো',
      'তিন মাস আগেও আমি জানতাম না AI ভিডিও কীভাবে বানাতে হয়...',
      'একটা পোস্টে ১৭৫ জন কমেন্ট করবে আমি কল্পনাও করিনি...',
      'যখন সবাই বলল এটা সম্ভব না, তখন আমি এই ফ্রি টুলটা টেস্ট করলাম',
      'আমার প্রথম ১০টা ভিডিও একদমই চলেনি — তারপর যে পরিবর্তনটা আনলাম',
      'একজন সাধারণ ক্রিয়েটর কীভাবে একা পুরো স্টুডিওর কাজ করছে দেখো',
      'রাত ২টায় এই প্রম্পটটা টেস্ট করতে গিয়ে অবাক হয়ে গেলাম...',
      'যদি আজকে আবার একদম নতুন করে শুরু করতে হতো, আমি ঠিক এটাই করতাম',
    ],
  },
];

export const CAPTION_TEMPLATES: { id: string; label_bn: string; text: string }[] = [
  {
    id: 'cap-1',
    label_bn: 'PDF গাইড / কমেন্ট হুক',
    text: 'এই ভিডিওতে [টপিক] শিখবে — শেষ পর্যন্ত দেখো 👇 কমেন্টে [কীওয়ার্ড] লিখো, PDF গাইড পাঠিয়ে দেবো!',
  },
  {
    id: 'cap-2',
    label_bn: 'সমস্যা ও দ্রুত সমাধান',
    text: 'তুমি কি [সমস্যা]-তে ভুগছো? সমাধানটা ৩০ সেকেন্ডে দেখে নাও 👀',
  },
  {
    id: 'cap-3',
    label_bn: 'ফ্রি মেথড হুক',
    text: 'টাকা ছাড়াই [জিনিস] — কীভাবে? পুরো পদ্ধতি ভিডিওতে 👇',
  },
  {
    id: 'cap-4',
    label_bn: 'মাস্ট-নো টুল অ্যালার্ট',
    text: 'এই টুলটা না জানলে তুমি অনেক পিছিয়ে আছো! 😱',
  },
  {
    id: 'cap-5',
    label_bn: 'কমিউনিটি পোল / কমেন্ট বুস্ট',
    text: 'কমেন্টে জানাও — তুমি কোনটা ব্যবহার করো? 👇',
  },
];

// ── STEPS 7 & 10: 5 PDF GUIDES WITH FOLLOW-GATE & DEEP-LINK SLUGS ──────────
export type PdfGuideSlug =
  | 'gemini-motion'
  | 'gemma-4'
  | 'flow'
  | 'vids-avatar'
  | 'free-claude';

export interface PdfGuideItem {
  slug: PdfGuideSlug;
  title_bn: string;
  keyword: string;
  summary_bn: string;
  driveUrl: string;
  modelTag: string;
}

export const PDF_GUIDES: PdfGuideItem[] = [
  {
    slug: 'gemini-motion',
    title_bn: 'Claude-এর ভাইরাল মোশন Gemini দিয়ে বানান',
    keyword: 'MOTION',
    summary_bn: 'পেইড সাবস্ক্রিপশন ছাড়াই Google Gemini ব্যবহার করে ভাইরাল মোশন গ্রাফিক্স ও অ্যানিমেশন বানানোর ধাপে ধাপে গাইড।',
    driveUrl: 'https://drive.google.com/file/d/1oWOP2FWad293XExYmxTJ-R1vW2ce_Nmi/view?usp=drivesdk',
    modelTag: 'Gemini + Motion',
  },
  {
    slug: 'gemma-4',
    title_bn: 'ফোনেই ফ্রি AI — Google Gemma 4, নেট ছাড়াই',
    keyword: 'GEMMA4',
    summary_bn: 'ইন্টারনেট ছাড়াই নিজের স্মার্টফোনে Google Gemma 4 অফলাইন AI চালানোর সম্পূর্ণ সেটআপ ও ব্যবহারের নিয়ম।',
    driveUrl: 'https://drive.google.com/file/d/1J_w3D7h3Xv0CY9vnSrlXUEKdz0GI5DC4/view?usp=drivesdk',
    modelTag: 'Offline Mobile AI',
  },
  {
    slug: 'flow',
    title_bn: 'ছবি দিলেই সিনেমার মতো ভিডিও! — Google Flow + Gemini Omni 1.2 Flash',
    keyword: 'FLOW',
    summary_bn: 'Google Flow-এর বর্তমান মূল মডেল Gemini Omni 1.2 Flash দিয়ে স্থির ছবি থেকে সিনেম্যাটিক ভিডিও তৈরির কমপ্লিট PDF।',
    driveUrl: 'https://drive.google.com/file/d/1fVE2J5GV5ixk--3o7x-Ogps7YreWzL4u/view?usp=drivesdk',
    modelTag: 'Gemini Omni 1.2 Flash',
  },
  {
    slug: 'vids-avatar',
    title_bn: 'ফ্রি-তে নিজের AI অ্যাভাটার দিয়ে ভিডিও বানান! — Google Vids',
    keyword: 'VIDS',
    summary_bn: 'ক্যামেরার সামনে না দাঁড়িয়েই Google Vids দিয়ে নিজের AI অ্যাভাটার প্রেজেন্টেশন ও এক্সপ্লেইনার ভিডিও বানানোর গাইড।',
    driveUrl: 'https://drive.google.com/file/d/14kcyqVCjcDEauIUKrMnTDZ5SGuR6Vvp0/view?usp=drivesdk',
    modelTag: 'Google Vids Avatar',
  },
  {
    slug: 'free-claude',
    title_bn: 'টাকা ছাড়াই Claude ডেস্কটপ চালান! — Developer Mode + Free LLM API',
    keyword: 'CLAUDE',
    summary_bn: 'মাসিক বিল ছাড়াই Claude Desktop-এ Developer Mode ও ফ্রি LLM API যুক্ত করে কাজ করার প্র্যাকটিক্যাল গাইড।',
    driveUrl: 'https://drive.google.com/file/d/17Vr_WR7QgY8wk3w5Tu3BMIRWi0jjIf9w/view?usp=drivesdk',
    modelTag: 'Free LLM API',
  },
];

export const PDF_SHARE_BASE_URL = 'https://rayhan-ai-studio.vercel.app';

export function parsePdfDeepLinkSlug(search: string): PdfGuideSlug | null {
  try {
    const params = new URLSearchParams(search);
    const raw = (params.get('pdf') || '').trim().toLowerCase();
    const matched = PDF_GUIDES.find((g) => g.slug === raw);
    return matched ? matched.slug : null;
  } catch {
    return null;
  }
}

export function buildPdfDeepLink(slug: string, origin?: string): string {
  const cleanedOrigin = (origin || '').trim().replace(/\/+$/, '');
  const usePublicFallback =
    !cleanedOrigin ||
    cleanedOrigin.includes('localhost') ||
    cleanedOrigin.includes('127.0.0.1') ||
    cleanedOrigin.includes('ais-dev-');
  const base = usePublicFallback ? PDF_SHARE_BASE_URL : cleanedOrigin;
  return `${base}/?pdf=${encodeURIComponent(slug)}`;
}

export interface AddPdfPromptInput {
  title: string;
  date: string;
  keyword: string;
  driveUrl: string;
}

export function buildAddPdfPrompt(input: AddPdfPromptInput): string {
  const title = input.title.trim() || 'গাইডের শিরোনাম';
  const date = input.date.trim() || 'তারিখ';
  const keyword = input.keyword.trim().toUpperCase() || 'KEYWORD';
  const driveUrl = input.driveUrl.trim() || 'https://drive.google.com/...';
  return `PDF লাইব্রেরিতে এই নতুন গাইডটা যোগ করো: [${title}, ${date}, ${keyword}, ${driveUrl}]`;
}

// ── STEP 7: WEEKLY AI NEWS (5 ITEMS) ───────────────────────────────────────
export interface WeeklyNewsItem {
  id: string;
  number_bn: string;
  headline_bn: string;
  detail_bn: string;
}

export const WEEKLY_AI_NEWS: WeeklyNewsItem[] = [
  {
    id: 'news-1',
    number_bn: '১',
    headline_bn: 'Gemini Omni 1.2 Flash এখন Flow-এর মূল ভিডিও মডেল',
    detail_bn: 'Veo 3.1-এর জায়গা নিয়েছে; YouTube Create-এ ফ্রিতে চেষ্টা করা যায়।',
  },
  {
    id: 'news-2',
    number_bn: '২',
    headline_bn: 'Kling 3.0 এসেছে',
    detail_bn: '৩ থেকে ১৫ সেকেন্ডের ভিডিও, একসাথে ৬ শট, নেটিভ অডিও।',
  },
  {
    id: 'news-3',
    number_bn: '৩',
    headline_bn: 'Runway Gen-4.5',
    detail_bn: 'রেফারেন্স ছবি দিয়ে ক্যামেরা কন্ট্রোলসহ ভিডিও।',
  },
  {
    id: 'news-4',
    number_bn: '৪',
    headline_bn: 'Seedance 2.5',
    detail_bn: 'ByteDance-এর নতুন ভিডিও মডেল, মাল্টি-শট সিনেমাটিক ভিডিও।',
  },
  {
    id: 'news-5',
    number_bn: '৫',
    headline_bn: 'Wan 3.0 লিডারবোর্ডে প্রথম',
    detail_bn: 'ওপেন-সোর্স ভিডিও মডেল, ফ্রি এক্সপোর্টে ওয়াটারমার্ক নেই।',
  },
];

// ── STEP 8: AI GLOSSARY (20 TERMS) + LEARNING ROADMAP (4 LEVELS) ───────────
export interface GlossaryTerm {
  id: string;
  term: string;
  meaning_bn: string;
}

export const AI_GLOSSARY_TERMS: GlossaryTerm[] = [
  { id: 'g-1', term: 'প্রম্পট', meaning_bn: 'AI-কে দেওয়া নির্দেশ; যত পরিষ্কার নির্দেশ, তত ভালো আউটপুট' },
  { id: 'g-2', term: 'মডেল', meaning_bn: 'AI-এর মস্তিষ্ক; যেমন GPT, Claude, Gemini, Veo' },
  { id: 'g-3', term: 'LLM', meaning_bn: 'বড় ভাষার মডেল; লেখা বোঝে ও লেখে' },
  { id: 'g-4', term: 'MCP', meaning_bn: 'AI-কে অন্য টুলের সাথে যুক্ত করার রাস্তা; যেমন Claude থেকে ElevenLabs চালানো' },
  { id: 'g-5', term: 'RAG', meaning_bn: 'AI-কে তোমার ফাইল পড়িয়ে উত্তর দেওয়ানো' },
  { id: 'g-6', term: 'টোকেন', meaning_bn: 'AI-এর হিসাবের একক; লেখার ছোট ছোট টুকরো' },
  { id: 'g-7', term: 'ফাইন-টিউন', meaning_bn: 'মডেলকে নির্দিষ্ট কাজে আরও ভালো করা' },
  { id: 'g-8', term: 'লিপ-সিঙ্ক', meaning_bn: 'মুখের নড়াচড়া আর কথার মিল' },
  { id: 'g-9', term: 'B-roll', meaning_bn: 'মূল ভিডিওর ওপরে বসানো অতিরিক্ত ফুটেজ' },
  { id: 'g-10', term: 'হুক', meaning_bn: 'ভিডিওর প্রথম ৩ সেকেন্ড; দর্শক থামে না চলে যায়, এখানেই ঠিক হয়' },
  { id: 'g-11', term: 'CTA', meaning_bn: 'Call to Action; "কমেন্ট করো", "ফলো করো" বলা' },
  { id: 'g-12', term: 'ভাইরাল স্কোর', meaning_bn: 'AI-এর ধারণা: ভিডিওটা কতটা ভাইরাল হতে পারে' },
  { id: 'g-13', term: 'ওয়াটারমার্ক', meaning_bn: 'ফ্রি ভিডিওতে টুলের নামের ছাপ' },
  { id: 'g-14', term: 'ফ্রেম', meaning_bn: 'ভিডিওর একটা স্থির ছবি; ভিডিও মানেই অনেক ফ্রেম পরপর' },
  { id: 'g-15', term: 'রেন্ডার', meaning_bn: 'AI-এর বানানো ভিডিও/ছবি ফাইলে পরিণত করা' },
  { id: 'g-16', term: 'আপস্কেল', meaning_bn: 'ছোট ছবিকে বড় ও পরিষ্কার করা' },
  { id: 'g-17', term: 'নেগেটিভ প্রম্পট', meaning_bn: 'কী চাই না, সেটা লিখে দেওয়া' },
  { id: 'g-18', term: 'সিড', meaning_bn: 'একই ছবি/ভিডিও আবার বানানোর নম্বর' },
  { id: 'g-19', term: 'ক্যারেক্টার কনসিস্টেন্সি', meaning_bn: 'প্রতিটা সিনে একই চরিত্র একই রকম দেখানো' },
  { id: 'g-20', term: 'API', meaning_bn: 'একটা অ্যাপ থেকে আরেকটা অ্যাপে AI ব্যবহার করার চাবি' },
];

export interface RoadmapLevel {
  level: number;
  label_bn: string;
  timeframe_bn: string;
  steps_bn: string;
  goal_bn: string;
}

export const LEARNING_ROADMAP_LEVELS: RoadmapLevel[] = [
  {
    level: 1,
    label_bn: 'লেভেল ১ — নতুন',
    timeframe_bn: 'দিন ১–৭',
    steps_bn: 'ChatGPT দিয়ে আইডিয়া + CapCut দিয়ে প্রথম রিলস বানাও।',
    goal_bn: 'প্রথম ৩টা ভিডিও পোস্ট করা।',
  },
  {
    level: 2,
    label_bn: 'লেভেল ২ — শিখছো',
    timeframe_bn: 'সপ্তাহ ২–৩',
    steps_bn: 'ElevenLabs ভয়েস + Imagen ছবি + Flow ভিডিও — পুরো ৮ ধাপের PDF গাইড সিরিজ শেষ করো।',
    goal_bn: 'সপ্তাহে ৩টা ভিডিও।',
  },
  {
    level: 3,
    label_bn: 'লেভেল ৩ — এগিয়ে',
    timeframe_bn: 'মাস ২',
    steps_bn: 'ফেসলেস চ্যানেল শুরু করো + Fliki/InVideo দিয়ে অটোমেশন।',
    goal_bn: 'প্রথম ১,০০০ ফলোয়ার।',
  },
  {
    level: 4,
    label_bn: 'লেভেল ৪ — প্রো',
    timeframe_bn: 'মাস ৩+',
    steps_bn: 'ক্লায়েন্টের জন্য প্রোডাক্ট অ্যাড বানাও (Higgsfield), OpusClip দিয়ে শর্টস, আয় শুরু করো।',
    goal_bn: 'AI দিয়ে আয়।',
  },
];
