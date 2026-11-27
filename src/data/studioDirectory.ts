import type { BilingualText } from './types';

export type StudioCategoryId =
  | 'video'
  | 'chat'
  | 'image'
  | 'audio'
  | 'editing'
  | 'research'
  | 'marketing'
  | 'files'
  | 'design'
  | 'coding'
  | 'budget-models';

export interface StudioCategoryMeta {
  id: StudioCategoryId;
  title_bn: string;
  title_en: string;
  subtitle_bn: string;
  subtitle_en: string;
  icon: string;
  colorHex: string;
  gradientClass: string;
  softBgClass: string;
  borderClass: string;
  textClass: string;
}

export interface ToolCoursePrompt {
  label_bn: string;
  label_en: string;
  prompt: string;
}

export interface ToolFullCourse {
  badge_bn: string;
  badge_en: string;
  overview: BilingualText;
  whatYouCanDo: BilingualText[];
  keyFeatures: BilingualText[];
  stepByStepMastery: BilingualText[];
  proPrompts: ToolCoursePrompt[];
  bestPairedWith: string[];
}

export interface StudioAiTool {
  id: string;
  name: string;
  maker: string;
  domain: string;
  url: string;
  category: StudioCategoryId;
  brandColor: string;
  pricing: 'free' | 'freemium' | 'paid' | 'pay-per-use';
  pricingLabel_bn?: string;
  visitNote_bn?: string;
  isViral?: boolean;
  tagline: BilingualText;
  bestFor: BilingualText;
  banglaSupport: 'excellent' | 'good' | 'basic';
  fullCourse?: ToolFullCourse;
}

export const STUDIO_CATEGORIES: StudioCategoryMeta[] = [
  {
    id: 'video',
    title_bn: 'ভিডিও জেনারেশন',
    title_en: 'AI Video Gen',
    subtitle_bn: 'Google Flow (Omni 1.2 Flash), Higgsfield, Kling, Runway, Sora, HeyGen',
    subtitle_en: 'Google Flow (Omni 1.2 Flash), Higgsfield, Kling, Runway, Sora, HeyGen',
    icon: 'Film',
    colorHex: '#D97706',
    gradientClass: 'from-amber-500 to-amber-600',
    softBgClass: 'bg-amber-50 dark:bg-amber-950/35',
    borderClass: 'border-amber-200 dark:border-amber-500/30',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  {
    id: 'chat',
    title_bn: 'চ্যাট ও স্ক্রিপ্টিং',
    title_en: 'Chat & Writing',
    subtitle_bn: 'ChatGPT, Claude AI, Google Gemini, DeepSeek, Perplexity, Grok',
    subtitle_en: 'ChatGPT, Claude AI, Google Gemini, DeepSeek, Perplexity, Grok',
    icon: 'MessageSquare',
    colorHex: '#0F766E',
    gradientClass: 'from-teal-700 to-emerald-800',
    softBgClass: 'bg-teal-50 dark:bg-teal-950/35',
    borderClass: 'border-teal-200 dark:border-teal-500/30',
    textClass: 'text-teal-800 dark:text-teal-300',
  },
  {
    id: 'image',
    title_bn: 'ইমেজ ও আর্ট',
    title_en: 'Image & Art',
    subtitle_bn: 'Midjourney, Google Imagen, GPT Image, Ideogram, FLUX, Leonardo',
    subtitle_en: 'Midjourney, Google Imagen, GPT Image, Ideogram, FLUX, Leonardo',
    icon: 'Image',
    colorHex: '#B45309',
    gradientClass: 'from-[#161E24] to-[#0B0F13]',
    softBgClass: 'bg-stone-100 dark:bg-white/5',
    borderClass: 'border-stone-300 dark:border-white/15',
    textClass: 'text-stone-800 dark:text-amber-300',
  },
  {
    id: 'audio',
    title_bn: 'ভয়েস, মিউজিক ও SFX',
    title_en: 'Audio & Music',
    subtitle_bn: 'ElevenLabs, Suno AI, Claude MCP Sound Design, Udio, Adobe Podcast',
    subtitle_en: 'ElevenLabs, Suno AI, Claude MCP Sound Design, Udio, Adobe Podcast',
    icon: 'Music',
    colorHex: '#D97706',
    gradientClass: 'from-amber-600 to-orange-600',
    softBgClass: 'bg-amber-50 dark:bg-amber-950/35',
    borderClass: 'border-amber-200 dark:border-amber-500/30',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  {
    id: 'editing',
    title_bn: 'ভিডিও এডিটিং ও অটো-এডিট',
    title_en: 'Video Editing',
    subtitle_bn: 'Premiere Pro AI, CapCut AI, Gling AI, Descript, OpusClip, Submagic',
    subtitle_en: 'Premiere Pro AI, CapCut AI, Gling AI, Descript, OpusClip, Submagic',
    icon: 'Scissors',
    colorHex: '#0F766E',
    gradientClass: 'from-emerald-800 to-teal-700',
    softBgClass: 'bg-teal-50 dark:bg-teal-950/35',
    borderClass: 'border-teal-200 dark:border-teal-500/30',
    textClass: 'text-teal-800 dark:text-teal-300',
  },
  {
    id: 'research',
    title_bn: 'রিসার্চ ও স্টাডি',
    title_en: 'Research & Notes',
    subtitle_bn: 'NotebookLM, Perplexity, Elicit, Consensus, SciSpace',
    subtitle_en: 'NotebookLM, Perplexity, Elicit, Consensus, SciSpace',
    icon: 'GraduationCap',
    colorHex: '#0D9488',
    gradientClass: 'from-teal-700 to-teal-900',
    softBgClass: 'bg-teal-50 dark:bg-teal-950/35',
    borderClass: 'border-teal-200 dark:border-teal-500/30',
    textClass: 'text-teal-800 dark:text-teal-300',
  },
  {
    id: 'marketing',
    title_bn: 'মার্কেটিং ও সোশ্যাল',
    title_en: 'Marketing & Growth',
    subtitle_bn: 'Jasper AI, AdCreative.ai, Predis.ai, ManyChat AI, Buffer AI',
    subtitle_en: 'Jasper AI, AdCreative.ai, Predis.ai, ManyChat AI, Buffer AI',
    icon: 'Megaphone',
    colorHex: '#D97706',
    gradientClass: 'from-amber-500 to-orange-600',
    softBgClass: 'bg-amber-50 dark:bg-amber-950/35',
    borderClass: 'border-amber-200 dark:border-amber-500/30',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  {
    id: 'files',
    title_bn: 'ফাইল, PDF ও স্প্রেডশিট',
    title_en: 'Files & Sheets',
    subtitle_bn: 'Julius AI, ChatPDF, Rows AI, Copilot Excel, Claude Projects',
    subtitle_en: 'Julius AI, ChatPDF, Rows AI, Copilot Excel, Claude Projects',
    icon: 'FileSpreadsheet',
    colorHex: '#334155',
    gradientClass: 'from-[#161E24] to-[#0B0F13]',
    softBgClass: 'bg-stone-100 dark:bg-white/5',
    borderClass: 'border-stone-300 dark:border-white/15',
    textClass: 'text-stone-800 dark:text-amber-300',
  },
  {
    id: 'design',
    title_bn: 'ডিজাইন ও প্রেজেন্টেশন',
    title_en: 'Design & Slides',
    subtitle_bn: 'Canva Magic, Gamma AI, Napkin AI, Framer AI, Recraft AI',
    subtitle_en: 'Canva Magic, Gamma AI, Napkin AI, Framer AI, Recraft AI',
    icon: 'Palette',
    colorHex: '#D97706',
    gradientClass: 'from-amber-500 to-amber-600',
    softBgClass: 'bg-amber-50 dark:bg-amber-950/35',
    borderClass: 'border-amber-200 dark:border-amber-500/30',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  {
    id: 'coding',
    title_bn: 'কোডিং ও ওয়েব অ্যাপ',
    title_en: 'Coding & Apps',
    subtitle_bn: 'Google AI Studio, Cursor, Claude Code, Bolt.new, GitHub Copilot, v0',
    subtitle_en: 'Google AI Studio, Cursor, Claude Code, Bolt.new, GitHub Copilot, v0',
    icon: 'Code2',
    colorHex: '#0F766E',
    gradientClass: 'from-teal-700 to-emerald-800',
    softBgClass: 'bg-teal-50 dark:bg-teal-950/35',
    borderClass: 'border-teal-200 dark:border-teal-500/30',
    textClass: 'text-teal-800 dark:text-teal-300',
  },
  {
    id: 'budget-models',
    title_bn: 'সস্তায় সব মডেল',
    title_en: 'Budget All-in-One',
    subtitle_bn: 'Vosu AI — $১ থেকে শুরু, মাসিক প্ল্যান ছাড়া সেরা ইমেজ/ভিডিও/অডিও মডেল',
    subtitle_en: 'Vosu AI — Pay-per-use access to top image, video & audio models from $1',
    icon: 'Coins',
    colorHex: '#D97706',
    gradientClass: 'from-amber-600 to-amber-700',
    softBgClass: 'bg-amber-50 dark:bg-amber-950/35',
    borderClass: 'border-amber-200 dark:border-amber-500/30',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
];

export const STUDIO_AI_TOOLS: StudioAiTool[] = [
  // ===================== 1. AI VIDEO GENERATION =====================
  {
    id: 'tool-google-flow',
    name: 'Google Flow (Omni 1.2 Flash / Veo)',
    maker: 'Google Labs',
    domain: 'labs.google',
    url: 'https://labs.google/fx/tools/flow',
    category: 'video',
    brandColor: '#2563EB',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'ফ্রিতে সিনেমাটিক AI ভিডিও জেনারেশন, সিন বিল্ডার এবং নেটিভ অডিওসহ Omni 1.2 Flash / Veo ইঞ্জিন।',
      en: 'Google’s AI filmmaking studio powered by Veo & Omni 1.2 Flash with scene builder, camera controls, and native audio.',
    },
    bestFor: {
      bn: 'ফ্রিতে হাই-কোয়ালিটি সিনেমাটিক শট, ধারাবাহিক দৃশ্য ও সাউন্ডসহ ভিডিও',
      en: 'Free high-quality cinematic shots, scene continuity & synced audio',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'ফ্রি ভিডিও জেনারেশন কোর্স',
      badge_en: 'Free AI Filmmaking Course',
      overview: {
        bn: 'Google Flow হলো ক্রিয়েটরদের জন্য গুগলের ডেডিকেটেড AI ফিল্মমেকিং স্টুডিও। এর Omni 1.2 Flash ও Veo মডেল দিয়ে ফ্রিতেই দারুণ সিনেমাটিক ভিডিও, ক্যামেরা মুভমেন্ট এবং সিন-টু-সিন কন্টিনিউটি তৈরি করা যায়।',
        en: 'Google Flow is Google’s dedicated AI filmmaking workspace combining Veo and Omni 1.2 Flash for realistic physics, camera motion, and scene chaining.',
      },
      whatYouCanDo: [
        { bn: 'টেক্সট প্রম্পট থেকে সরাসরি অডিওসহ সিনেমাটিক ভিডিও শট তৈরি', en: 'Text-to-video generation with natural synced sound effects and ambience' },
        { bn: 'ইমেজ-টু-ভিডিও (Frames to Video): নিজের বানানো ক্যারেক্টার ছবিকে জীবন্ত ভিডিওতে রূপান্তর', en: 'Image-to-video animation preserving your exact character & art style' },
        { bn: 'Scene Builder দিয়ে একাধিক ক্লিপ জোড়া লাগিয়ে পূর্ণাঙ্গ গল্প তৈরি', en: 'Chain multiple consistent clips inside Scene Builder into one cohesive story' },
        { bn: 'Ingredients ফিচারে একই চরিত্র ও লোকেশন সব শটে ধরে রাখা', en: 'Use Ingredients to lock character, prop, and location consistency across shots' },
      ],
      keyFeatures: [
        { bn: 'Omni 1.2 Flash / Veo ফাস্ট জেনারেশন (ফ্রি ক্রেডিটসহ)', en: 'Fast Omni 1.2 Flash & Veo video engine with free monthly credits' },
        { bn: 'ক্যামেরা কন্ট্রোল: Dolly In, Orbit, Tracking, Pan, Drone Sweep', en: 'Built-in cinematic camera presets (Dolly, Orbit, Crane, Tracking)' },
        { bn: 'ফ্রেম এক্সটেন্ড ও জাম্প-টু সিন ফিচার', en: 'Extend shots smoothly and transition to the next scene' },
      ],
      stepByStepMastery: [
        { bn: '১. প্রথমে Midjourney বা Imagen দিয়ে আপনার মূল চরিত্র ও দৃশ্যের একটি হাই-রেজোলিউশন ছবি বানান।', en: '1. Generate your anchor character & scene still first using Imagen or Midjourney.' },
        { bn: '২. Google Flow-এ গিয়ে "Frames to Video" সিলেক্ট করে ছবিটি আপলোড করুন এবং Omni 1.2 Flash / Veo মডেল বেছে নিন।', en: '2. Open Frames to Video in Google Flow, upload your frame, and select Omni 1.2 Flash / Veo.' },
        { bn: '৩. প্রম্পটে [Subject Action] + [Camera Move] + [Lighting & Mood] + [Ambient Sound]—এই ৪ অংশ লিখুন।', en: '3. Structure your prompt: [Subject Action] + [Camera Move] + [Lighting] + [Ambient Sound].' },
        { bn: '৪. প্রথম ক্লিপ পছন্দ হলে "Add to Scene" দিয়ে পরের শট Extend করুন যাতে ব্যাকগ্রাউন্ড ও পোশাক একই থাকে।', en: '4. Click Add to Scene and extend to keep character wardrobe and lighting continuous.' },
      ],
      proPrompts: [
        {
          label_bn: 'সিনেমাটিক বৃষ্টির ঢাকা শট (Omni 1.2 Flash)',
          label_en: 'Cinematic Rainy Dhaka Street Shot',
          prompt: 'Cinematic 35mm tracking shot of a young Bangladeshi filmmaker standing under a neon-lit Dhaka overpass during monsoon rain, soft amber street reflections on wet asphalt, slow dolly-in camera movement, shallow depth of field, natural sound of soft rain and distant city traffic.',
        },
        {
          label_bn: 'ইমেজ থেকে ডাইনামিক ক্যামেরা মোশন',
          label_en: 'Dynamic Image-to-Video Camera Prompt',
          prompt: 'Slow cinematic orbit camera moving smoothly around the subject, subtle breeze moving hair and clothing, warm golden hour rim light flickering through leaves, ultra-realistic 24fps film grain, zero morphing.',
        },
      ],
      bestPairedWith: ['Midjourney', 'Claude AI', 'ElevenLabs', 'CapCut AI'],
    },
  },
  {
    id: 'tool-higgsfield',
    name: 'Higgsfield AI',
    maker: 'Higgsfield',
    domain: 'higgsfield.ai',
    url: 'https://higgsfield.ai',
    category: 'video',
    brandColor: '#E11D48',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'ভাইরাল সিনেমাটিক ক্যামেরা কন্ট্রোল, Crash Zoom, Bullet Time ও হাই-এন্ড কমার্শিয়াল ভিডিও জেনারেশন।',
      en: 'Viral cinematic camera-motion presets (Crash Zoom, FPV, Bullet Time) and stylized AI commercial video engine.',
    },
    bestFor: {
      bn: 'হলিউড স্টাইল ক্যামেরা মুভমেন্ট, ভাইরাল রিলস ও কমার্শিয়াল অ্যাড শট',
      en: 'Hollywood camera moves, viral reels & high-impact commercial shots',
    },
    banglaSupport: 'good',
    fullCourse: {
      badge_bn: 'ভাইরাল ক্যামেরা মোশন গাইড',
      badge_en: 'Viral Camera Motion Guide',
      overview: {
        bn: 'Higgsfield AI বর্তমানে AI কনটেন্ট ক্রিয়েটরদের মধ্যে সবচেয়ে ভাইরাল ভিডিও প্ল্যাটফর্ম—কারণ এটি সাধারণ স্থির ছবিকেও অবিশ্বাস্য হলিউড ক্যামেরা অ্যাঙ্গেল, Crash Zoom, FPV Drone এবং VFX ট্রানজিশনে বদলে দেয়।',
        en: 'Higgsfield AI dominates viral AI filmmaking thanks to its director-grade camera presets like Crash Zoom, Bullet Time, Handheld Action, and Soul character consistency.',
      },
      whatYouCanDo: [
        { bn: 'একটি ছবি থেকে ५०+ সিনেমাটিক ক্যামেরা মোশন (Crash Zoom, Bullet Time, Crane, FPV)', en: 'Apply 50+ pro cinema camera presets to a single still frame' },
        { bn: 'প্রোডাক্ট কমার্শিয়াল ও ফ্যাশন/ব্র্যান্ড রিলস বানানো', en: 'Create eye-catching commercial ads & stylized social reels' },
        { bn: 'একই মুখ ও স্টাইল ধরে রেখে ধারাবাহিক শট তৈরি (Soul / Character Lock)', en: 'Maintain consistent character identity across dramatic scenes' },
      ],
      keyFeatures: [
        { bn: 'Director Camera Presets (Crash Zoom, Dolly Zoom, 360 Orbit, Whip Pan)', en: 'Director-level camera motion presets built right in' },
        { bn: 'VFX ও ভাইরাল ট্রানজিশন ইফেক্টস (Explosion, Disintegration, Portal)', en: 'Built-in VFX hooks for instant scroll-stopping intros' },
        { bn: 'মাল্টি-মডেল স্টুডিও ইন্টিগ্রেশন', en: 'Unified studio for stylized photo-to-cinema generation' },
      ],
      stepByStepMastery: [
        { bn: '১. স্পষ্ট ও হাই-কনট্রাস্ট লাইটিংয়ের একটি ৯:১৬ (রিলস) বা ১৬:৯ ছবি আপলোড করুন।', en: '1. Upload a sharp, high-contrast 9:16 or 16:9 hero still image.' },
        { bn: '২. "Camera Motion" লাইব্রেরি থেকে দৃশ্য অনুযায়ী ১টি প্রিসেট বাছুন (যেমন হুকের জন্য Crash Zoom বা FPV)।', en: '2. Pick one bold camera preset for your hook (e.g. Crash Zoom or FPV Drone).' },
        { bn: '৩. প্রম্পটে অপ্রয়োজনীয় কথা বাদ দিয়ে শুধু চরিত্রের এক্সপ্রেশন ও মুভমেন্ট স্পষ্ট লিখুন।', en: '3. Keep the motion prompt tight—describe only subject action and atmosphere.' },
        { bn: '৪. জেনারেট হওয়া ৩–৫ সেকেন্ডের ক্লিপটিকে রিলসের প্রথম ৩ সেকেন্ডে "Scroll-Stopper Hook" হিসেবে ব্যবহার করুন।', en: '4. Place the generated 3–5s clip as your scroll-stopping opening hook.' },
      ],
      proPrompts: [
        {
          label_bn: 'ভাইরাল কমার্শিয়াল হুক প্রম্পট',
          label_en: 'Viral Commercial Product Hook',
          prompt: 'Dramatic high-speed crash zoom toward the glowing matte-black coffee cup on a volcanic rock, steam swirling upward in slow motion, sparks of golden sunlight piercing mist, luxury commercial cinematography, razor sharp focus.',
        },
      ],
      bestPairedWith: ['Midjourney', 'Google Flow (Omni 1.2 Flash / Veo)', 'ElevenLabs', 'Premiere Pro AI'],
    },
  },
  {
    id: 'tool-kling',
    name: 'Kling AI',
    maker: 'Kuaishou',
    domain: 'klingai.com',
    url: 'https://klingai.com',
    category: 'video',
    brandColor: '#10B981',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'অত্যন্ত বাস্তবসম্মত মানুষের নড়াচড়া, মুখের এক্সপ্রেশন, লিপ-সিঙ্ক এবং ফ্রি ডেইলি ক্রেডিট।',
      en: 'Ultra-smooth human motion physics, expressive facial acting, lip-sync, and daily free credits.',
    },
    bestFor: {
      bn: 'মানুষের স্বাভাবিক চলাফেরা, এক্সপ্রেশন ও ইমেজ-টু-ভিডিও অ্যানিমেশন',
      en: 'Natural human motion, acting & image-to-video animation',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-runway',
    name: 'Runway Gen-4',
    maker: 'Runway',
    domain: 'runwayml.com',
    url: 'https://runwayml.com',
    category: 'video',
    brandColor: '#0F172A',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'প্রফেশনাল মোশন ব্রাশ, Act-One ফেস পারফরম্যান্স ও ফিল্মমেকারদের জন্য স্টুডিও ভিডিও কন্ট্রোল।',
      en: 'Director-level video generation with Act-One facial capture, Motion Brush, and character consistency.',
    },
    bestFor: {
      bn: 'ফিল্মমেকিং, ক্যারেক্টার কনসিস্টেন্সি ও কন্ট্রোলড এডিটিং',
      en: 'Filmmaking, character consistency & fine motion control',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-sora',
    name: 'OpenAI Sora',
    maker: 'OpenAI',
    domain: 'sora.com',
    url: 'https://sora.com',
    category: 'video',
    brandColor: '#111827',
    pricing: 'paid',
    isViral: true,
    tagline: {
      bn: 'স্টোরিবোর্ড, রিমিক্স ও ব্লেন্ড ফিচারসহ OpenAI-এর উচ্চমানের সিনেমাটিক ভিডিও মডেল।',
      en: 'OpenAI’s high-fidelity cinematic video engine with Storyboard, Remix, and Blend workflows.',
    },
    bestFor: {
      bn: 'স্টোরিবোর্ড ভিত্তিক ক্রিয়েটিভ শর্ট ফিল্ম ও কনসেপ্ট ভিডিও',
      en: 'Storyboard-driven creative short films & visual concepts',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-hailuo',
    name: 'Hailuo AI (MiniMax)',
    maker: 'MiniMax',
    domain: 'hailuoai.video',
    url: 'https://hailuoai.video',
    category: 'video',
    brandColor: '#F97316',
    pricing: 'freemium',
    tagline: {
      bn: 'দ্রুত, ডাইনামিক অ্যাকশন দৃশ্য এবং ইমোশনাল স্টোরিটেলিংয়ের জন্য জনপ্রিয় AI ভিডিও জেনারেটর।',
      en: 'Fast, dynamic action scenes and expressive storytelling video generator.',
    },
    bestFor: {
      bn: 'অ্যাকশন, অ্যানিমে ও দ্রুত সোশ্যাল শর্টস',
      en: 'Action shots, anime scenes & rapid social shorts',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-heygen',
    name: 'HeyGen',
    maker: 'HeyGen',
    domain: 'heygen.com',
    url: 'https://www.heygen.com',
    category: 'video',
    brandColor: '#6366F1',
    pricing: 'freemium',
    tagline: {
      bn: 'ক্যামেরার সামনে না দাঁড়িয়েই বাস্তবসম্মত AI অ্যাভাটার উপস্থাপক ও ভিডিও ট্রান্সলেশন।',
      en: 'Lifelike AI presenter avatars and lip-synced multi-language video translation.',
    },
    bestFor: {
      bn: 'ফেসলেস এডুকেশনাল ভিডিও, কোর্স ও বিজনেস এক্সপ্লেইনার',
      en: 'AI presenter videos, courses & lip-synced translation',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-luma',
    name: 'Luma Dream Machine',
    maker: 'Luma Labs',
    domain: 'lumalabs.ai',
    url: 'https://lumalabs.ai/dream-machine',
    category: 'video',
    brandColor: '#0EA5E9',
    pricing: 'freemium',
    tagline: {
      bn: 'স্টার্ট ও এন্ড কীফ্রেম দিয়ে স্মুথ ট্রানজিশন ও কল্পনাপ্রসূত লুপ ভিডিও তৈরি।',
      en: 'Smooth start-to-end keyframe transitions and imaginative cinematic loops.',
    },
    bestFor: {
      bn: 'দুই ছবির মাঝে স্মুথ ট্রানজিশন ও লুপিং ভিজ্যুয়াল',
      en: 'Start/end keyframe morph transitions & smooth loops',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-pika',
    name: 'Pika Labs',
    maker: 'Pika',
    domain: 'pika.art',
    url: 'https://pika.art',
    category: 'video',
    brandColor: '#EC4899',
    pricing: 'freemium',
    tagline: {
      bn: 'Pikaffects দিয়ে মজাদার ভাইরাল ইফেক্টস (Squish, Melt, Explode) ও দ্রুত সোশ্যাল রিলস।',
      en: 'Viral Pikaffects (Squish, Melt, Cake-ify) and fast stylized social clips.',
    },
    bestFor: {
      bn: 'মজাদার ভাইরাল রিলস ও ক্রিয়েটিভ প্রোডাক্ট হুক',
      en: 'Fun viral reels & playful visual effects',
    },
    banglaSupport: 'basic',
  },

  // ===================== 2. CHAT & SCRIPTING =====================
  {
    id: 'tool-chatgpt',
    name: 'ChatGPT',
    maker: 'OpenAI',
    domain: 'chatgpt.com',
    url: 'https://chatgpt.com',
    category: 'chat',
    brandColor: '#10A37F',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'ভাইরাল আইডিয়া ব্রেইনস্টর্মিং, কনটেন্ট হুক, ইমেজ জেনারেশন, ভয়েস চ্যাট ও অল-রাউন্ড সহকারী।',
      en: 'All-in-one brainstorming powerhouse for viral video ideas, hooks, voice mode, data analysis, and images.',
    },
    bestFor: {
      bn: 'ভাইরাল ভিডিও আইডিয়া, হুক জেনারেশন, ব্রেইনস্টর্মিং ও দৈনন্দিন সব কাজ',
      en: 'Viral video ideation, hooks, all-round writing & live voice mode',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'সম্পূর্ণ ChatGPT কোর্স',
      badge_en: 'Complete ChatGPT Mastery',
      overview: {
        bn: 'ChatGPT শুধু সাধারণ চ্যাটবট নয়—এটি কনটেন্ট ক্রিয়েটরদের জন্য সেরা আইডিয়া ফ্যাক্টরি। ভিডিওর ভাইরাল টপিক খোঁজা, ১০টি আকর্ষণীয় হুক বানানো, কাস্টম GPT তৈরি এবং ডেটা বিশ্লেষণে এটি অসাধারণ।',
        en: 'ChatGPT is the ultimate ideation engine for creators—ideal for viral hooks, custom GPTs, web search, image concepts, and interactive Canvas editing.',
      },
      whatYouCanDo: [
        { bn: 'একটি টপিক থেকে ৩০ দিনের ভাইরাল ফেসবুক/ইউটিউব কনটেন্ট আইডিয়া ও হুক বের করা', en: 'Generate 30-day viral content calendars and scroll-stopping hooks' },
        { bn: 'Canvas মোডে স্ক্রিপ্ট ও আর্টিকেল লাইন-বাই-লাইন এডিট করা', en: 'Co-edit scripts and articles side-by-side in Canvas mode' },
        { bn: 'Deep Research ও Web Search দিয়ে সাম্প্রতিক ট্রেন্ডিং নিউজ বিশ্লেষণ', en: 'Analyze breaking trends using live Web Search & Deep Research' },
        { bn: 'নিজের চ্যানেলের স্টাইল শিখিয়ে Custom GPT বানানো', en: 'Build reusable Custom GPTs trained on your exact channel style' },
      ],
      keyFeatures: [
        { bn: 'Reasoning Models (যুক্তি, কৌশল ও জটিল প্ল্যানিং)', en: 'Advanced Reasoning models for strategy and complex logic' },
        { bn: 'GPT Image (একই চ্যাটে থাম্বনেইল কনসেপ্ট ও পোস্টার)', en: 'Built-in GPT Image generation for quick thumbnail mockups' },
        { bn: 'Live Voice Mode ও Memory ফিচার', en: 'Natural real-time Voice Mode & cross-chat Memory' },
      ],
      stepByStepMastery: [
        { bn: '১. সবসময় প্রম্পটে Role + Audience + Goal + Format এই ৪টি অংশ দিন।', en: '1. Always include Role + Audience + Goal + Format in your prompt.' },
        { bn: '২. প্রথম উত্তর সরাসরি কপি করবেন না—বলুন "এটাকে আরও তীক্ষ্ণ ও প্রথম ৩ সেকেন্ডে কৌতূহল জাগানো বানাও"।', en: '2. Iterate: ask it to sharpen the first 3 seconds for curiosity and retention.' },
        { bn: '৩. ভিডিওর জন্য প্রথমে ChatGPT দিয়ে ৫টি ভাইরাল অ্যাঙ্গেল বের করে তারপর NotebookLM ও Claude-এ নিয়ে যান।', en: '3. Use ChatGPT to nail the viral angle, then pass it to NotebookLM & Claude.' },
      ],
      proPrompts: [
        {
          label_bn: 'ভাইরাল ফেসবুক/রিলস আইডিয়া ও হুক প্রম্পট',
          label_en: 'Viral Video Idea & Hook Generator',
          prompt: 'তুমি একজন বাংলাদেশের টপ ভাইরাল কনটেন্ট স্ট্র্যাটেজিস্ট। টপিক: "[তোমার টপিক লিখো]"। এই টপিকে ফেসবুক রিলস ও ইউটিউব শর্টসের জন্য ৫টি হাই-রিটেনশন ভিডিও আইডিয়া দাও। প্রতিটি আইডিয়ার জন্য প্রথম ৩ সেকেন্ডের একটি শকিং/কৌতূহল-জাগানো বাংলা হুক এবং কেন মানুষ শেষ পর্যন্ত দেখবে তা লেখো।',
        },
      ],
      bestPairedWith: ['NotebookLM', 'Claude AI', 'Google Flow (Omni 1.2 Flash / Veo)'],
    },
  },
  {
    id: 'tool-claude',
    name: 'Claude AI',
    maker: 'Anthropic',
    domain: 'claude.ai',
    url: 'https://claude.ai',
    category: 'chat',
    brandColor: '#D97757',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'সবচেয়ে প্রাকৃতিক ও মানবিক স্টোরিটেলিং স্ক্রিপ্ট, প্রো-কোডিং এবং MCP কানেক্টরে ElevenLabs সাউন্ড ডিজাইন।',
      en: 'Most human-sounding storytelling scripts, top-tier coding, Artifacts, and MCP connector for ElevenLabs SFX/BGM.',
    },
    bestFor: {
      bn: 'সেরা বাংলা/ইংরেজি ভিডিও স্ক্রিপ্ট, MCP অটো-সাউন্ড ডিজাইন ও প্রো কোডিং',
      en: 'Human-grade video scripts, Claude+ElevenLabs MCP audio & pro coding',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'সম্পূর্ণ Claude + MCP কোর্স',
      badge_en: 'Complete Claude & MCP Course',
      overview: {
        bn: 'ক্রিয়েটরদের কাছে স্ক্রিপ্ট লেখার জন্য Claude AI হলো #১ পছন্দ—কারণ এর লেখা রোবোটিক নয়, বরং আবেগপূর্ণ ও বাস্তব মানুষের মতো। এছাড়া Claude-এর MCP Connector দিয়ে ElevenLabs যুক্ত করলে স্ক্রিপ্টের সাথে সাথে SFX ও BGM-ও বানানো যায়!',
        en: 'Claude AI is #1 for authentic storytelling scripts without AI clichés—plus Claude Connectors (MCP) link directly to ElevenLabs for automated sound design and voiceovers.',
      },
      whatYouCanDo: [
        { bn: 'রোবোটিক ভাব ছাড়া হৃদয়স্পর্শী বাংলা ডকুমেন্টারি, রিলস ও ইউটিউব স্ক্রিপ্ট লেখা', en: 'Write emotionally gripping, natural scripts without generic AI phrasing' },
        { bn: 'Claude Projects-এ নিজের পুরোনো স্ক্রিপ্ট রেখে হুবহু নিজের ভয়েস-টোন ধরে রাখা', en: 'Store your past scripts in Claude Projects to match your exact writing voice' },
        { bn: 'Claude MCP Connector-এ ElevenLabs কানেক্ট করে এক কমান্ডেই SFX, BGM ও ভয়েসওভার তৈরি', en: 'Connect ElevenLabs via Claude MCP to generate scene-by-scene SFX & voiceovers' },
        { bn: 'Artifacts ফিচারে সরাসরি ইন্টার‌্যাকটিভ চার্ট, স্টোরিবোর্ড টেবিল ও ওয়েব পেজ প্রিভিউ', en: 'Preview live interactive storyboards, tables, and web apps in Artifacts' },
      ],
      keyFeatures: [
        { bn: 'MCP (Model Context Protocol) Connectors — ElevenLabs, Drive, Notion ইন্টিগ্রেশন', en: 'MCP Connectors bridging Claude directly to ElevenLabs and creative tools' },
        { bn: 'Projects ও Custom Styles (নিজের টোন সেট করা)', en: 'Projects & Custom Writing Styles for brand consistency' },
        { bn: 'অতুলনীয় দীর্ঘ-ফর্ম স্টোরিটেলিং ও কোডিং ক্ষমতা', en: 'Industry-leading long-form prose and architecture coding' },
      ],
      stepByStepMastery: [
        { bn: '১. NotebookLM থেকে পাওয়া রিসার্চ নোটস কপি করে Claude-এ পেস্ট করুন।', en: '1. Paste your verified research bullets from NotebookLM into Claude.' },
        { bn: '২. বলুন: "সাধারণ AI-এর মতো না লিখে একজন দক্ষ গল্পকারের মতো ছোট ছোট বাক্যে, ইমোশন ও পজসহ স্ক্রিপ্ট লেখো এবং প্রতিটি লাইনের পাশে [Visual] ও [SFX] নোট দাও"।', en: '2. Instruct Claude to write tight spoken sentences with [Visual] and [SFX] cues.' },
        { bn: '৩. Claude Desktop / Settings → Connectors-এ গিয়ে ElevenLabs MCP কানেক্ট করলে সরাসরি স্ক্রিপ্টের জন্য সাউন্ড ইফেক্টস জেনারেট করতে পারবেন।', en: '3. Enable ElevenLabs in Claude Connectors (MCP) to generate matching SFX/voice right from the script.' },
      ],
      proPrompts: [
        {
          label_bn: 'হাই-রিটেনশন বাংলা ভিডিও স্ক্রিপ্ট + ভিজ্যুয়াল/SFX টেবিল',
          label_en: 'High-Retention Script + Visual/SFX Cue Table',
          prompt: 'নিচের রিসার্চ তথ্যগুলো দিয়ে ৬০ সেকেন্ডের একটি দুর্দান্ত বাংলা ভিডিও স্ক্রিপ্ট লেখো। শর্ত: ১) প্রথম ৩ সেকেন্ডে কৌতূহল তৈরি করবে, ২) কোনো কঠিন বা রোবোটিক শব্দ থাকবে না—মুখের কথার মতো স্বাভাবিক হবে, ৩) একটি টেবিলে [সময়] | [ভয়েসওভার লাইন] | [AI ভিডিও শট আইডিয়া] | [SFX ও মিউজিক মুড] সাজিয়ে দাও। রিসার্চ: [এখানে পেস্ট করো]',
        },
      ],
      bestPairedWith: ['NotebookLM', 'ElevenLabs', 'Google Flow (Omni 1.2 Flash / Veo)'],
    },
  },
  {
    id: 'tool-gemini',
    name: 'Google Gemini',
    maker: 'Google',
    domain: 'gemini.google.com',
    url: 'https://gemini.google.com',
    category: 'chat',
    brandColor: '#4285F4',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'বিশাল কনটেক্সট, ইউটিউব/ভিডিও বিশ্লেষণ, সাবলীল বাংলা এবং Google Workspace + Imagen + Veo ইকোসিস্টেম।',
      en: 'Massive context window, native YouTube & video analysis, fluent Bangla, and deep Google Workspace integration.',
    },
    bestFor: {
      bn: 'ভিডিও আপলোড করে বিশ্লেষণ, লম্বা PDF, বাংলা লেখা ও Google ইকোসিস্টেম',
      en: 'Analyzing videos/PDFs directly, fluent Bangla & Google Workspace',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'সম্পূর্ণ Gemini কোর্স',
      badge_en: 'Complete Gemini Mastery',
      overview: {
        bn: 'Google Gemini হলো সেরা মাল্টিমোডাল AI—আপনি সরাসরি একটি পুরো ভিডিও বা ১ ঘণ্টার ইউটিউব লিংক দিয়ে জিজ্ঞেস করতে পারবেন "এই ভিডিওর হুক, এডিটিং ও প্রম্পট ব্রেকডাউন দাও!"',
        en: 'Gemini natively understands video, audio, PDFs, and YouTube links—making it unbeatable for reverse-engineering viral videos and research.',
      },
      whatYouCanDo: [
        { bn: 'যেকোনো ভাইরাল ভিডিও আপলোড করে তার শট-বাই-শট ব্রেকডাউন ও প্রম্পট বের করা', en: 'Upload any viral video to extract shot-by-shot camera & lighting breakdowns' },
        { bn: 'পুরো বই বা ৫০ পৃষ্ঠার PDF একসাথে পড়ে সহজ বাংলা সারসংক্ষেপ তৈরি', en: 'Summarize 100+ page PDFs and research reports into clean Bangla notes' },
        { bn: 'Gems তৈরি করে নিজের পার্সোনাল AI প্রম্পট ইঞ্জিনিয়ার বানানো', en: 'Create custom Gems tailored for video prompt engineering' },
      ],
      keyFeatures: [
        { bn: '১M+ টোকেন কনটেক্সট (বড় ভিডিও, অডিও ও কোডবেস একসাথে)', en: 'Huge 1M+ token multimodal context window' },
        { bn: 'Deep Research রিপোর্ট ও সরাসরি Google Docs-এ এক্সপোর্ট', en: 'Automated Deep Research with 1-click Google Docs export' },
        { bn: 'ইমেজ (Imagen) ও ক্যানভাস ইন্টিগ্রেশন', en: 'Integrated Imagen generation & interactive Canvas' },
      ],
      stepByStepMastery: [
        { bn: '১. কোনো ভাইরাল AI ভিডিওর স্টাইল শিখতে চাইলে ভিডিওটি Gemini-তে আপলোড করুন।', en: '1. Upload a reference clip to Gemini.' },
        { bn: '২. বলুন: "প্রতিটি সিনের ক্যামেরা অ্যাঙ্গেল, লাইটিং, কালার গ্রেডিং এবং Google Flow / Higgsfield-এর জন্য রেডিমেড ইংরেজি প্রম্পট বানিয়ে দাও"।', en: '2. Ask Gemini to break down every shot into ready-to-use video prompts.' },
      ],
      proPrompts: [
        {
          label_bn: 'ভিডিও রিভার্স-ইঞ্জিনিয়ারিং প্রম্পট',
          label_en: 'Reverse-Engineer Video to Prompts',
          prompt: 'Analyze this video shot by shot. For each scene, list: 1) Timestamp, 2) Camera movement & lens look, 3) Lighting & color palette, and 4) A ready-to-use cinematic text-to-video prompt I can paste into Google Flow or Higgsfield AI.',
        },
      ],
      bestPairedWith: ['NotebookLM', 'Google Flow (Omni 1.2 Flash / Veo)', 'Google AI Studio'],
    },
  },
  {
    id: 'tool-deepseek',
    name: 'DeepSeek',
    maker: 'DeepSeek',
    domain: 'deepseek.com',
    url: 'https://chat.deepseek.com',
    category: 'chat',
    brandColor: '#3B82F6',
    pricing: 'free',
    tagline: {
      bn: 'সম্পূর্ণ ফ্রি ও শক্তিশালী DeepThink রিজনিং—গণিত, লজিক, স্ট্র্যাটেজি ও কোডিংয়ে অসাধারণ।',
      en: 'Free open-weight reasoning model excelling at math, strategy, and coding logic.',
    },
    bestFor: {
      bn: 'ফ্রি ডিপ রিজনিং, গণিত ও লজিক্যাল প্রবলেম সলভিং',
      en: 'Free deep reasoning, STEM & logical workflows',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-perplexity',
    name: 'Perplexity AI',
    maker: 'Perplexity',
    domain: 'perplexity.ai',
    url: 'https://www.perplexity.ai',
    category: 'chat',
    brandColor: '#14B8A6',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'প্রতিটি উত্তরের সাথে আসল ওয়েবসাইটের সোর্স লিংকসহ লাইভ AI সার্চ ও রিসার্চ ইঞ্জিন।',
      en: 'Real-time AI answer engine citing live web sources for fact-checked research.',
    },
    bestFor: {
      bn: 'ফ্যাক্ট-চেকড লাইভ তথ্য, ডকুমেন্টারি রিসার্চ ও ট্রেন্ড খোঁজা',
      en: 'Fact-checked live research & documentary sourcing',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-grok',
    name: 'Grok',
    maker: 'xAI',
    domain: 'grok.com',
    url: 'https://grok.com',
    category: 'chat',
    brandColor: '#1F2937',
    pricing: 'freemium',
    tagline: {
      bn: 'রিয়েল-টাইম সোশ্যাল ট্রেন্ড, DeepSearch ও দ্রুত ফটো-রিয়ালিস্টিক ছবি জেনারেশন।',
      en: 'Live social trend radar, DeepSearch, and rapid image generation.',
    },
    bestFor: {
      bn: 'ব্রেকিং ট্রেন্ড, সোশ্যাল মিডিয়া টপিক ও দ্রুত ইমেজ কনসেপ্ট',
      en: 'Breaking trends & fast social-media topic radar',
    },
    banglaSupport: 'good',
  },

  // ===================== 3. IMAGE & ART =====================
  {
    id: 'tool-midjourney',
    name: 'Midjourney',
    maker: 'Midjourney',
    domain: 'midjourney.com',
    url: 'https://www.midjourney.com',
    category: 'image',
    brandColor: '#4F46E5',
    pricing: 'paid',
    isViral: true,
    tagline: {
      bn: 'সিনেমাটিক ফ্রেম, চরিত্রের ধারাবাহিকতা (--cref) ও স্টাইল লক (--sref) এর জন্য বিশ্বের সেরা ইমেজ AI।',
      en: 'Gold standard for cinematic keyframes, character consistency (--cref), and art direction (--sref).',
    },
    bestFor: {
      bn: 'ভিডিওর স্টোরিবোর্ড ফ্রেম, সিনেমাটিক আর্ট ও ইউনিক ভিজ্যুয়াল স্টাইল',
      en: 'Cinema keyframes, storyboard stills & consistent character art',
    },
    banglaSupport: 'basic',
    fullCourse: {
      badge_bn: 'Midjourney প্রো ফ্রেম গাইড',
      badge_en: 'Midjourney Keyframe Guide',
      overview: {
        bn: 'সেরা AI ভিডিও বানাতে হলে আগে সেরা স্থির ফ্রেম (Keyframe) বানাতে হয়—আর সিনেমাটিক লাইটিং ও ফিল্ম লুকের জন্য Midjourney এখনো অপ্রতিদ্বন্দ্বী।',
        en: 'Great AI video starts with breathtaking keyframes—Midjourney delivers unmatched film lighting, composition, and style references.',
      },
      whatYouCanDo: [
        { bn: 'Google Flow বা Higgsfield-এর জন্য ১৬:৯ ও ৯:১৬ সিনেমাটিক স্টার্টিং ফ্রেম তৈরি', en: 'Create ultra-crisp 16:9 and 9:16 anchor frames for Google Flow & Higgsfield' },
        { bn: '--sref ও --cref প্যারামিটার দিয়ে পুরো গল্পে একই আর্ট-স্টাইল ও চরিত্র ধরে রাখা', en: 'Lock consistent art direction (--sref) and characters (--cref) across 20+ scenes' },
      ],
      keyFeatures: [
        { bn: 'Web Editor (Inpainting, Zoom Out, Pan, Retexture)', en: 'Full web canvas editor with Retexture, Pan & Inpaint' },
        { bn: 'Style Reference (--sref) ও Character Reference (--cref)', en: 'Exact Style & Character Reference parameters' },
      ],
      stepByStepMastery: [
        { bn: '১. রিলসের জন্য প্রম্পটের শেষে `--ar 9:16`, ইউটিউবের জন্য `--ar 16:9` যোগ করুন।', en: '1. Append --ar 9:16 for Reels or --ar 16:9 for YouTube.' },
        { bn: '২. প্রথম সুন্দর ছবিটা পাওয়ার পর তার লিংক `--sref` হিসেবে দিয়ে বাকি সব দৃশ্য জেনারেট করুন।', en: '2. Reuse your favorite frame URL via --sref to keep every shot in the same world.' },
      ],
      proPrompts: [
        {
          label_bn: 'সিনেমাটিক স্টোরিবোর্ড ফ্রেম প্রম্পট',
          label_en: 'Cinematic Storyboard Still',
          prompt: 'Close-up film still of an elderly Bangladeshi boatman lighting a warm lantern on a misty river at dawn, volumetric golden fog, 35mm Kodak Portra 400 look, dramatic chiaroscuro lighting, hyper-detailed --ar 9:16 --stylize 250',
        },
      ],
      bestPairedWith: ['Google Flow (Omni 1.2 Flash / Veo)', 'Higgsfield AI', 'Kling AI'],
    },
  },
  {
    id: 'tool-imagen',
    name: 'Google Imagen / Nano Banana',
    maker: 'Google DeepMind',
    domain: 'labs.google',
    url: 'https://labs.google/fx/tools/image-fx',
    category: 'image',
    brandColor: '#0EA5E9',
    pricing: 'free',
    isViral: true,
    tagline: {
      bn: 'ফ্রিতে অসাধারণ ফটো-রিয়ালিস্টিক ছবি, নিখুঁত আলো-ছায়া ও স্মার্ট ইমেজ এডিটিং।',
      en: 'Free photorealistic image generation and precision editing powered by Google Imagen & Gemini Image.',
    },
    bestFor: {
      bn: 'ফ্রি ফটো-রিয়ালিস্টিক দৃশ্য, প্রোডাক্ট শট ও দ্রুত ছবি এডিট',
      en: 'Free photorealistic scenes, product shots & fast edits',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-ideogram',
    name: 'Ideogram',
    maker: 'Ideogram',
    domain: 'ideogram.ai',
    url: 'https://ideogram.ai',
    category: 'image',
    brandColor: '#7C3AED',
    pricing: 'freemium',
    tagline: {
      bn: 'ছবির ভেতর নিখুঁত টাইপোগ্রাফি, পোস্টার, লোগো ও ইউটিউব থাম্বনেইল টেক্সটের রাজা।',
      en: 'Unbeatable typography inside generated images—posters, logos, and thumbnails.',
    },
    bestFor: {
      bn: 'লোগো, পোস্টার, টি-শার্ট ডিজাইন ও টেক্সটযুক্ত থাম্বনেইল',
      en: 'Logos, posters & crisp typography inside artwork',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-flux',
    name: 'FLUX.1 (Black Forest Labs)',
    maker: 'Black Forest Labs',
    domain: 'bfl.ai',
    url: 'https://bfl.ai',
    category: 'image',
    brandColor: '#8B5CF6',
    pricing: 'freemium',
    tagline: {
      bn: 'বাস্তবসম্মত ত্বক, হাতের আঙুল ও ফটোগ্রাফির জন্য ওপেন-ওয়েট ও প্রো লেভেল ইমেজ ইঞ্জিন।',
      en: 'Ultra-realistic human skin texture, hands, and DSLR photography fidelity.',
    },
    bestFor: {
      bn: 'রিয়ালিস্টিক পোর্ট্রেট, কমার্শিয়াল ফটো ও কাস্টম LoRA ক্যারেক্টার',
      en: 'Realistic portraits, commercial ads & custom character LoRAs',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-leonardo',
    name: 'Leonardo AI',
    maker: 'Leonardo (Canva)',
    domain: 'leonardo.ai',
    url: 'https://leonardo.ai',
    category: 'image',
    brandColor: '#9333EA',
    pricing: 'freemium',
    tagline: {
      bn: 'ফ্রি ডেইলি টোকেনসহ গেম আর্ট, 3D ক্যারেক্টার, থাম্বনেইল ও ইমেজ আপস্কেলিং স্টুডিও।',
      en: 'All-in-one visual art studio with daily free tokens, 3D styles, and upscaler.',
    },
    bestFor: {
      bn: 'ফ্রি ডেইলি ইমেজ, 3D অ্যানিমেশন স্টাইল ও গেম এসেট',
      en: 'Daily free renders, 3D character styles & upscaling',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-magnific',
    name: 'Magnific AI',
    maker: 'Freepik / Magnific',
    domain: 'magnific.ai',
    url: 'https://magnific.ai',
    category: 'image',
    brandColor: '#A855F7',
    pricing: 'paid',
    tagline: {
      bn: 'সাধারণ AI ছবিকে আল্ট্রা-হাই ডিটেইল ৪K/৮K সিনেমাটিক টেক্সচারে আপস্কেল ও রিলাইট করা।',
      en: 'Creative AI upscaler & relighting engine turning good frames into 4K cinema masterpieces.',
    },
    bestFor: {
      bn: 'ইমেজ ৪K আপস্কেল, স্কিন ডিটেইল ও স্টুডিও রিলাইটিং',
      en: '4K creative upscaling & cinematic relighting',
    },
    banglaSupport: 'basic',
  },

  // ===================== 4. AUDIO, VOICE & MUSIC =====================
  {
    id: 'tool-elevenlabs',
    name: 'ElevenLabs',
    maker: 'ElevenLabs',
    domain: 'elevenlabs.io',
    url: 'https://elevenlabs.io',
    category: 'audio',
    brandColor: '#F59E0B',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'বিশ্বসেরা ইমোশনাল ভয়েসওভার, ভয়েস ক্লোনিং, সাউন্ড ইফেক্টস (SFX) ও Claude MCP সাউন্ড ডিজাইন।',
      en: 'World-leading expressive voiceovers, voice cloning, Sound Effects (SFX), and Claude MCP integration.',
    },
    bestFor: {
      bn: 'প্রাণবন্ত ভয়েসওভার, ভয়েস ক্লোনিং ও কাস্টম SFX সাউন্ড ডিজাইন',
      en: 'Lifelike voiceovers, cloning & custom Sound Effects (SFX)',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'ভয়েস + Claude MCP সাউন্ড কোর্স',
      badge_en: 'Voiceover & Claude MCP Audio Course',
      overview: {
        bn: 'ভিডিওর ৫০% প্রাণ হলো অডিও! ElevenLabs দিয়ে একদিকে যেমন আবেগপূর্ণ ভয়েসওভার তৈরি করা যায়, অন্যদিকে Claude-এর MCP Connector-এ ElevenLabs যুক্ত করলে পুরো ভিডিওর SFX ও BGM স্বয়ংক্রিয়ভাবে ডিজাইন করা যায়।',
        en: 'Audio makes 50% of a video’s impact. Pair ElevenLabs with Claude MCP Connectors to generate voiceovers, Foley SFX, and ambience directly from your script.',
      },
      whatYouCanDo: [
        { bn: 'স্ক্রিপ্ট থেকে গম্ভীর ডকুমেন্টারি বা এনার্জেটিক রিলস ভয়েসওভার তৈরি', en: 'Generate documentary narration or high-energy reels voiceovers' },
        { bn: 'টেক্সট লিখেই যেকোনো Sound Effect (Whoosh, Rain, Heartbeat, Risers) বানানো', en: 'Create custom Sound Effects (Whoosh, Foley, Risers) from text prompts' },
        { bn: 'Claude Connector (MCP)-এ ElevenLabs যোগ করে এক ক্লিকে স্ক্রিপ্টের সব SFX ও BGM তৈরি', en: 'Connect ElevenLabs MCP inside Claude to auto-generate SFX & BGM cues' },
      ],
      keyFeatures: [
        { bn: 'Multilingual v2 / Flash v2.5 (বাংলাসহ ৩২+ ভাষা)', en: 'Multilingual v2 & Flash v2.5 supporting Bangla & 32+ languages' },
        { bn: 'Text-to-Sound Effects (SFX) ও Voice Isolator', en: 'Text-to-SFX generator & studio Voice Isolator' },
        { bn: 'Official ElevenLabs MCP Server for Claude', en: 'Official MCP server connecting straight into Claude' },
      ],
      stepByStepMastery: [
        { bn: '১. স্ক্রিপ্টে বিরতি (Pause) দিতে `<break time="0.5s" />` বা ড্যাশ ব্যবহার করুন।', en: '1. Add natural pauses using punctuation or breaks for cinematic pacing.' },
        { bn: '২. Stability ৩৫–৫০% এবং Style Exaggeration ২০–৩৫% রাখলে কণ্ঠ সবচেয়ে প্রাণবন্ত শোনায়।', en: '2. Keep Stability around 40% for natural human emotion.' },
        { bn: '৩. SFX ট্যাবে (অথবা Claude MCP-তে) প্রতিটি দৃশ্য পরিবর্তনের জন্য "cinematic deep bass boom + soft whoosh" জেনারেট করুন।', en: '3. Generate transition whooshes, ambience, and risers via Text-to-SFX or Claude MCP.' },
      ],
      proPrompts: [
        {
          label_bn: 'Claude + ElevenLabs MCP সাউন্ড ডিজাইন কমান্ড',
          label_en: 'Claude + ElevenLabs MCP Sound Design Prompt',
          prompt: 'Using the connected ElevenLabs MCP tool, read my 45-second video script below and generate: 1) A warm cinematic voiceover, 2) 4 transition SFX clips (subtle riser, rain ambience, camera shutter click, deep cinematic boom) timed for each scene cut.',
        },
      ],
      bestPairedWith: ['Claude AI', 'Suno AI', 'Premiere Pro AI', 'CapCut AI'],
    },
  },
  {
    id: 'tool-suno',
    name: 'Suno AI',
    maker: 'Suno',
    domain: 'suno.com',
    url: 'https://suno.com',
    category: 'audio',
    brandColor: '#EA580C',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'কপিরাইট-ফ্রি সিনেমাটিক ব্যাকগ্রাউন্ড মিউজিক (BGM), ইন্সট্রুমেন্টাল ও সম্পূর্ণ বাংলা/ইংরেজি গান তৈরি।',
      en: 'Generate copyright-safe custom background music (BGM), cinematic scores, and full songs in seconds.',
    },
    bestFor: {
      bn: 'ভিডিওর জন্য পারফেক্ট ব্যাকগ্রাউন্ড মিউজিক (BGM) ও কাস্টম সাউন্ডট্র্যাক',
      en: 'Custom video background music (BGM) & cinematic scores',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'Suno BGM ও মিউজিক গাইড',
      badge_en: 'Suno BGM & Soundtrack Guide',
      overview: {
        bn: 'ফেসবুক ও ইউটিউব ভিডিওতে কপিরাইট স্ট্রাইকের ভয় ছাড়া মুড অনুযায়ী নিখুঁত ব্যাকগ্রাউন্ড মিউজিক বানানোর জন্য Suno AI সেরা।',
        en: 'Skip stock music hunting and copyright claims—compose mood-matched BGM scores tailored to your video’s exact pacing in Suno.',
      },
      whatYouCanDo: [
        { bn: 'Instrumental মোড অন করে ডকুমেন্টারি, সাসপেন্স, মোটিভেশনাল বা লো-ফাই BGM বানানো', en: 'Toggle Instrumental mode for documentary, suspense, epic, or lo-fi BGM' },
        { bn: 'বাংলা লিরিক্স লিখে ব্র্যান্ড জিংগল বা থিম সং তৈরি', en: 'Create custom Bangla brand jingles and channel intro themes' },
      ],
      keyFeatures: [
        { bn: 'Instrumental-Only সুইচ (ভিডিও BGM-এর জন্য মাস্ট)', en: 'Dedicated Instrumental toggle for clean voiceover-friendly BGM' },
        { bn: 'Extend ও Stem Separation (ভোকাল/ইন্সট্রুমেন্ট আলাদা করা)', en: 'Track Extend & Stem Separation for pro mixing' },
      ],
      stepByStepMastery: [
        { bn: '১. Create → Custom Mode অন করুন এবং "Instrumental" টগলটি চালু রাখুন।', en: '1. Open Custom Mode and turn ON the Instrumental switch.' },
        { bn: '২. Style বক্সে লিখুন: মুড + ইন্সট্রুমেন্ট + টেম্পো (যেমন: "emotional cinematic piano, warm cello, soft atmospheric pads, 85 BPM, building tension")।', en: '2. Specify Mood + Instruments + BPM in Style of Music.' },
      ],
      proPrompts: [
        {
          label_bn: 'সিনেমাটিক স্টোরিটেলিং BGM স্টাইল প্রম্পট',
          label_en: 'Cinematic Documentary BGM Prompt',
          prompt: 'Emotional cinematic documentary underscore, warm felt piano, subtle hans-zimmer style cello swell, ambient rain texture, clean mix with space for narration, 88 BPM, instrumental',
        },
      ],
      bestPairedWith: ['ElevenLabs', 'Premiere Pro AI', 'CapCut AI'],
    },
  },
  {
    id: 'tool-udio',
    name: 'Udio',
    maker: 'Udio',
    domain: 'udio.com',
    url: 'https://www.udio.com',
    category: 'audio',
    brandColor: '#D97706',
    pricing: 'freemium',
    tagline: {
      bn: 'স্টুডিও-গ্রেড সাউন্ড কোয়ালিটি ও নিখুঁত ইন্সট্রুমেন্টাল সেকশন এডিটিংসহ AI মিউজিক।',
      en: 'High-fidelity studio music generation with section-by-section inpainting.',
    },
    bestFor: {
      bn: 'হাই-ফিডেলিটি মিউজিক প্রোডাকশন ও অ্যাকোস্টিক স্কোর',
      en: 'High-fidelity audio scores & acoustic arrangements',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-adobe-podcast',
    name: 'Adobe Podcast AI (Enhance Speech)',
    maker: 'Adobe',
    domain: 'podcast.adobe.com',
    url: 'https://podcast.adobe.com/enhance',
    category: 'audio',
    brandColor: '#DC2626',
    pricing: 'freemium',
    tagline: {
      bn: 'মোবাইলে রেকর্ড করা নয়েজযুক্ত ভয়েসকে ১ ক্লিকে প্রফেশনাল স্টুডিও মাইক্রোফোন সাউন্ডে বদলে দেয়।',
      en: 'Turns noisy phone recordings into crisp studio-grade microphone audio in 1 click.',
    },
    bestFor: {
      bn: 'ব্যাকগ্রাউন্ড নয়েজ রিমুভ ও ক্রিস্টাল ক্লিয়ার ভয়েস',
      en: '1-click noise removal & studio voice enhancement',
    },
    banglaSupport: 'excellent',
  },

  // ===================== 5. VIDEO EDITING & AUTO-EDIT =====================
  {
    id: 'tool-capcut',
    name: 'CapCut AI',
    maker: 'ByteDance',
    domain: 'capcut.com',
    url: 'https://www.capcut.com',
    category: 'editing',
    brandColor: '#0F172A',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'অটো-ক্যাপশন, স্মার্ট কাট, রিলস ট্রানজিশন, অটো রিফ্রেম ও মোবাইল/পিসি দ্রুত এডিটিং।',
      en: 'Fastest social-video editor with Auto Captions, Smart Cut, Auto Reframe, and viral effects.',
    },
    bestFor: {
      bn: 'ফেসবুক রিলস, শর্টস এডিটিং, অটো ক্যাপশন ও দ্রুত ফিনিশিং',
      en: 'Facebook Reels, Shorts, auto-captions & viral templates',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'CapCut AI দ্রুত এডিট গাইড',
      badge_en: 'CapCut AI Rapid Edit Guide',
      overview: {
        bn: 'Google Flow ও Higgsfield-এর ক্লিপ, ElevenLabs ভয়েস ও Suno BGM একসাথে মিশিয়ে ৩০ মিনিটেই ভাইরাল রিলস রেডি করার সবচেয়ে দ্রুত এডিটর হলো CapCut AI।',
        en: 'CapCut AI lets you assemble AI video clips, voiceovers, BGM, dynamic captions, and beat-synced cuts in minutes.',
      },
      whatYouCanDo: [
        { bn: 'AI Auto-Cut দিয়ে ভয়েসের ফাঁকা অংশ (Silence) এক ক্লিকে কেটে ফেলা', en: 'Remove dead silences automatically with Auto-Cut' },
        { bn: 'ডাইনামিক ওয়ার্ড-বাই-ওয়ার্ড ক্যাপশন ও ট্রেন্ডিং ট্রানজিশন বসানো', en: 'Generate word-highlighted captions & beat-synced transitions' },
        { bn: 'Auto Reframe দিয়ে ১৬:৯ ইউটিউব ভিডিওকে মুহূর্তেই ৯:১৬ রিলস বানানো', en: 'Convert 16:9 YouTube edits to 9:16 Reels via Auto Reframe' },
      ],
      keyFeatures: [
        { bn: 'Auto Captions, Relight, Voice Isolation, AI Background Removal', en: 'Auto Captions, AI Relight, Voice Isolation & Cutout' },
        { bn: 'Keyframe Zoom ও Smooth Slow-Mo (Optical Flow)', en: 'Smooth Optical Flow slow-motion & keyframe zooms' },
      ],
      stepByStepMastery: [
        { bn: '১. প্রথমে ElevenLabs ভয়েসওভার টাইমলাইনে বসিয়ে অপ্রয়োজনীয় ফাঁকা অংশ কাটুন।', en: '1. Lay down your ElevenLabs voiceover track first and tighten gaps.' },
        { bn: '২. প্রতি ২–৩ সেকেন্ডে একটি নতুন AI ভিডিও ক্লিপ (Google Flow / Higgsfield) বসিয়ে রিটেনশন ধরে রাখুন।', en: '2. Switch visual shots every 2–3 seconds to keep viewer retention high.' },
        { bn: '৩. Suno BGM-এর ভলিউম -18dB থেকে -22dB রাখুন যাতে ভয়েস স্পষ্ট থাকে, আর প্রতি ট্রানজিশনে হালকা Whoosh SFX দিন।', en: '3. Duck Suno BGM to -20dB under narration and layer subtle SFX on cuts.' },
      ],
      proPrompts: [
        {
          label_bn: 'ভাইরাল রিলস এডিটিং চেকলিস্ট',
          label_en: 'Viral Reels Assembly Checklist',
          prompt: 'Audio Mix Formula: Voiceover = -3dB to -6dB | SFX Hits = -10dB to -14dB | Suno BGM = -20dB (Duck to -24dB during speech). Cut rhythm: 1.5s-2.5s visual change in first 10 seconds.',
        },
      ],
      bestPairedWith: ['Google Flow (Omni 1.2 Flash / Veo)', 'Higgsfield AI', 'ElevenLabs', 'Suno AI'],
    },
  },
  {
    id: 'tool-premiere',
    name: 'Adobe Premiere Pro AI',
    maker: 'Adobe',
    domain: 'adobe.com',
    url: 'https://www.adobe.com/products/premiere.html',
    category: 'editing',
    brandColor: '#9999FF',
    pricing: 'paid',
    isViral: true,
    tagline: {
      bn: 'Generative Extend, Text-Based Editing, Enhance Speech ও প্রো সিনেমাটিক কালার গ্রেডিং।',
      en: 'Industry-standard cinema editor upgraded with Generative Extend, Text-Based Editing, and Enhance Speech.',
    },
    bestFor: {
      bn: 'হাই-এন্ড ডকুমেন্টারি, কমার্শিয়াল এডিট, কালার গ্রেডিং ও সাউন্ড মিক্সিং',
      en: 'Pro documentaries, commercial edits, color grading & audio mastering',
    },
    banglaSupport: 'good',
    fullCourse: {
      badge_bn: 'Premiere Pro AI প্রো গাইড',
      badge_en: 'Premiere Pro AI Pro Guide',
      overview: {
        bn: 'প্রফেশনাল কালার গ্রেডিং (Lumetri), Generative Extend (ক্লিপ ছোট হলে AI দিয়ে বাড়ানো) এবং মাল্টি-ট্র্যাক সাউন্ড ডিজাইনের জন্য Premiere Pro সেরা।',
        en: 'Premiere Pro combines Generative Extend, Text-Based Editing, Auto-Ducking, and Lumetri film grading for broadcast-quality AI films.',
      },
      whatYouCanDo: [
        { bn: 'Generative Extend দিয়ে শর্ট AI ক্লিপের শেষে আরও ২ সেকেন্ড বাড়ানো', en: 'Extend short AI clips seamlessly with Firefly Generative Extend' },
        { bn: 'Essential Sound-এ Auto-Ducking দিয়ে ভয়েসের সময় BGM স্বয়ংক্রিয়ভাবে কমানো', en: 'Auto-Duck Suno BGM cleanly whenever narration plays' },
        { bn: 'সকল ভিন্ন ভিন্ন AI টুলের ক্লিপে একই Film LUT বসিয়ে এক রঙের সিনেমাটিক লুক দেওয়া', en: 'Unify clips from Flow, Higgsfield & Kling with one master Lumetri LUT' },
      ],
      keyFeatures: [
        { bn: 'Firefly Generative Extend & Text-Based Editing', en: 'Generative Extend & Text-Based rough cuts' },
        { bn: 'Lumetri Color Matching & Essential Sound Auto-Ducking', en: 'Lumetri Color Match & Essential Sound Auto-Ducking' },
      ],
      stepByStepMastery: [
        { bn: '১. ভিন্ন ভিন্ন AI টুল থেকে আনা ক্লিপগুলোতে Adjustment Layer নিয়ে একটি হালকা Film Grain + LUT দিন—সবগুলো একই সিনেমার মনে হবে!', en: '1. Place an Adjustment Layer with subtle 35mm grain + LUT over all AI clips for seamless visual unity.' },
        { bn: '২. Essential Sound প্যানেলে Voiceover-কে "Dialogue" এবং Suno BGM-কে "Music → Ducking" সেট করুন।', en: '2. Tag narration as Dialogue and enable Auto-Ducking on your Music track.' },
      ],
      proPrompts: [
        {
          label_bn: 'সিনেমাটিক ইউনিফাইং গ্রেড ফর্মুলা',
          label_en: 'Unified AI Cinema Color Formula',
          prompt: 'Adjustment Layer Stack: 1) Lumetri Color (Subtle Kodak 2383 LUT at 35% intensity, +8 Contrast, -10 Highlights, +5 Shadows) -> 2) Subtle Vignette (-0.4) -> 3) Fine 35mm Film Grain overlay at 12% opacity.',
        },
      ],
      bestPairedWith: ['Google Flow (Omni 1.2 Flash / Veo)', 'Higgsfield AI', 'ElevenLabs', 'Suno AI'],
    },
  },
  {
    id: 'tool-gling',
    name: 'Gling AI',
    maker: 'Gling',
    domain: 'gling.ai',
    url: 'https://www.gling.ai',
    category: 'editing',
    brandColor: '#C026D3',
    pricing: 'freemium',
    tagline: {
      bn: 'ইউটিউবারদের জন্য অটো-এডিট AI: খারাপ টেক, চুপ থাকা অংশ ও ভুল লাইন নিজেই কেটে দেয় এবং Premiere-এ এক্সপোর্ট করে।',
      en: 'AI auto-editor for YouTubers: automatically cuts bad takes, silences, and filler words, then exports to Premiere/CapCut.',
    },
    bestFor: {
      bn: 'টকিং-হেড ইউটিউব ভিডিও অটো-এডিট ও রাফ-কাট',
      en: 'Auto-editing talking-head videos & rough cuts',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-descript',
    name: 'Descript',
    maker: 'Descript',
    domain: 'descript.com',
    url: 'https://www.descript.com',
    category: 'editing',
    brandColor: '#3B82F6',
    pricing: 'freemium',
    tagline: {
      bn: 'ওয়ার্ড ডকুমেন্টের মতো লেখা কেটে ভিডিও এডিট করুন—সাথে Eye Contact ও Studio Sound AI।',
      en: 'Edit videos like a Google Doc with AI Eye Contact, Underlord auto-editor, and Studio Sound.',
    },
    bestFor: {
      bn: 'পডকাস্ট, টিউটোরিয়াল ও টেক্সট-বেজড দ্রুত অটো এডিট',
      en: 'Text-based video editing, Eye Contact & podcasts',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-opusclip',
    name: 'OpusClip',
    maker: 'Opus',
    domain: 'opus.pro',
    url: 'https://www.opus.pro',
    category: 'editing',
    brandColor: '#8B5CF6',
    pricing: 'freemium',
    tagline: {
      bn: 'একটি লম্বা ইউটিউব ভিডিও থেকে ১ ক্লিকে ১০টি ভাইরাল শর্টস/রিলস অটো-কাট ও ক্যাপশনসহ বানায়।',
      en: 'Turns 1 long video into 10 viral-scored Shorts/Reels with B-roll and dynamic captions automatically.',
    },
    bestFor: {
      bn: 'লম্বা ভিডিও থেকে অটো ভাইরাল রিলস ও শর্টস তৈরি',
      en: 'Repurposing long videos into viral Shorts/Reels',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-submagic',
    name: 'Submagic',
    maker: 'Submagic',
    domain: 'submagic.co',
    url: 'https://www.submagic.co',
    category: 'editing',
    brandColor: '#F43F5E',
    pricing: 'freemium',
    tagline: {
      bn: 'অটো বি-রোল, অটো জুম, সাউন্ড ইফেক্টস এবং ভাইরাল ইমোজি ক্যাপশন—২ মিনিটে শর্টস রেডি।',
      en: 'Auto B-roll, auto-zooms, SFX, and viral Hormozi-style captions in 2 minutes.',
    },
    bestFor: {
      bn: 'অটো বি-রোল, জুম ও ভাইরাল শর্টস ক্যাপশন',
      en: 'Auto B-roll, zooms & high-retention captions',
    },
    banglaSupport: 'good',
  },

  // ===================== 6. RESEARCH & STUDY =====================
  {
    id: 'tool-notebooklm',
    name: 'Google NotebookLM',
    maker: 'Google',
    domain: 'notebooklm.google.com',
    url: 'https://notebooklm.google.com',
    category: 'research',
    brandColor: '#0891B2',
    pricing: 'free',
    isViral: true,
    tagline: {
      bn: 'নিজের ৫০টি PDF, YouTube ভিডিও ও ওয়েবসাইট একত্র করে হ্যালুসিনেশন-মুক্ত গভীর রিসার্চ ও অডিও ওভারভিউ।',
      en: 'Upload 50+ PDFs, YouTube links & docs for source-grounded research, mind maps, and Audio Overviews.',
    },
    bestFor: {
      bn: 'ভিডিও স্ক্রিপ্টের গভীর রিসার্চ, ফ্যাক্ট-চেকিং ও পড়াশোনার নোটস',
      en: 'Deep video research, fact-checking & study synthesis',
    },
    banglaSupport: 'excellent',
    fullCourse: {
      badge_bn: 'NotebookLM রিসার্চ মাস্টারি',
      badge_en: 'NotebookLM Research Mastery',
      overview: {
        bn: 'ডকুমেন্টারি বা ইনফরমেটিভ ভিডিওর আগে সবচেয়ে বড় চ্যালেঞ্জ হলো সঠিক তথ্য গুছিয়ে নেওয়া। NotebookLM সম্পূর্ণ ফ্রি এবং এটি কেবল আপনার দেওয়া সোর্স থেকেই নির্ভুল তথ্য ও মাইন্ডম্যাপ বানায়।',
        en: 'NotebookLM is 100% free and grounds every single answer strictly in your uploaded PDFs, articles, and YouTube links with clickable citations.',
      },
      whatYouCanDo: [
        { bn: 'একটি ভিডিও টপিকের ওপর ১০–২০টি আর্টিকেল ও ইউটিউব লিংক দিয়ে চমকপ্রদ অজানা তথ্য বের করা', en: 'Combine 20 articles & YouTube links to uncover surprising storytelling angles' },
        { bn: '১ ক্লিকে Interactive Mind Map ও অডিও পডকাস্ট ওভারভিউ তৈরি', en: 'Generate interactive Mind Maps & Audio Overview podcasts in 1 click' },
      ],
      keyFeatures: [
        { bn: 'সম্পূর্ণ ফ্রি ও সোর্স-সাইটেশনসহ উত্তর (হ্যালুসিনেশন নেই)', en: '100% free with inline source citations' },
        { bn: 'YouTube URL, PDF, Google Docs ও অডিও ফাইল সাপোর্ট', en: 'Supports YouTube URLs, PDFs, Docs, and audio files' },
      ],
      stepByStepMastery: [
        { bn: '১. নতুন Notebook খুলে আপনার টপিকের ৩–১০টি সেরা ওয়েব লিংক, PDF বা ইউটিউব ভিডিও যোগ করুন।', en: '1. Create a Notebook and add 3–10 trusted links, PDFs, or YouTube videos.' },
        { bn: '২. নিচের প্রম্পটটি দিয়ে সবচেয়ে চমকপ্রদ ফ্যাক্টগুলো বের করে নিন, তারপর সেগুলো Claude-এ দিয়ে স্ক্রিপ্ট লেখান।', en: '2. Extract surprising hooks & verified facts, then pass them into Claude for scripting.' },
      ],
      proPrompts: [
        {
          label_bn: 'ভিডিও ডকুমেন্টারির জন্য রিসার্চ এক্সট্র্যাকশন প্রম্পট',
          label_en: 'Documentary Fact & Hook Extractor',
          prompt: 'আমার আপলোড করা সব সোর্স বিশ্লেষণ করে সহজ বাংলায় বের করে দাও: ১) সবচেয়ে চমকপ্রদ ৫টি অজানা তথ্য যা দর্শককে অবাক করবে, ২) গল্পের শুরু-মধ্য-শেষ সাজানোর জন্য একটি টাইমলাইন, এবং ৩) প্রতিটি তথ্যের পাশে সোর্স রেফারেন্স।',
        },
      ],
      bestPairedWith: ['ChatGPT', 'Claude AI', 'Perplexity AI'],
    },
  },
  {
    id: 'tool-elicit',
    name: 'Elicit',
    maker: 'Elicit',
    domain: 'elicit.com',
    url: 'https://elicit.com',
    category: 'research',
    brandColor: '#0284C7',
    pricing: 'freemium',
    tagline: {
      bn: 'লাখ লাখ বৈজ্ঞানিক রিসার্চ পেপার খুঁজে টেবিল আকারে ফলাফল বিশ্লেষণ করে দেয়।',
      en: 'Automates literature reviews across millions of peer-reviewed scientific papers.',
    },
    bestFor: {
      bn: 'সায়েন্স ভিডিওর তথ্য যাচাই ও একাডেমিক গবেষণা',
      en: 'Scientific fact-checking & academic research',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-consensus',
    name: 'Consensus',
    maker: 'Consensus',
    domain: 'consensus.app',
    url: 'https://consensus.app',
    category: 'research',
    brandColor: '#06B6D4',
    pricing: 'freemium',
    tagline: {
      bn: 'যেকোনো প্রশ্নে বিজ্ঞানীরা কী বলছেন তা "Yes / No Meter" সহ পেপার থেকে প্রমাণ দেখায়।',
      en: 'Evidence-based scientific search showing peer-reviewed consensus meters.',
    },
    bestFor: {
      bn: 'হেলথ, সাইকোলজি ও সায়েন্স কনটেন্টের প্রমাণভিত্তিক তথ্য',
      en: 'Evidence-backed claims for health & science videos',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-scispace',
    name: 'SciSpace',
    maker: 'SciSpace',
    domain: 'typeset.io',
    url: 'https://typeset.io',
    category: 'research',
    brandColor: '#0EA5E9',
    pricing: 'freemium',
    tagline: {
      bn: 'কঠিন রিসার্চ পেপারের যেকোনো লাইন হাইলাইট করলেই সহজ ভাষায় বুঝিয়ে দেয়।',
      en: 'Highlight any complex equation or research paragraph to get an instant plain explanation.',
    },
    bestFor: {
      bn: 'কঠিন পিডিএফ ও টেকনিক্যাল পেপার সহজ করা',
      en: 'Simplifying dense technical papers & charts',
    },
    banglaSupport: 'good',
  },

  // ===================== 7. MARKETING & SOCIAL MEDIA =====================
  {
    id: 'tool-adcreative',
    name: 'AdCreative.ai',
    maker: 'AdCreative',
    domain: 'adcreative.ai',
    url: 'https://www.adcreative.ai',
    category: 'marketing',
    brandColor: '#EC4899',
    pricing: 'paid',
    tagline: {
      bn: 'হাই-কনভার্টিং ফেসবুক/ইনস্টাগ্রাম অ্যাড ব্যানার, অ্যাড কপি ও কনভার্সন স্কোরিং।',
      en: 'Generates high-converting ad banners, ad copy, and predictive conversion scores.',
    },
    bestFor: {
      bn: 'ফেসবুক অ্যাড ব্যানার, ই-কমার্স ক্যাম্পেইন ও প্রোডাক্ট সেলস',
      en: 'Facebook ad creatives & e-commerce campaigns',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-predis',
    name: 'Predis.ai',
    maker: 'Predis',
    domain: 'predis.ai',
    url: 'https://predis.ai',
    category: 'marketing',
    brandColor: '#DB2777',
    pricing: 'freemium',
    tagline: {
      bn: 'এক লাইনের আইডিয়া থেকে ক্যারোজেল পোস্ট, শর্ট ভিডিও, ক্যাপশন ও হ্যাশট্যাগ অটো তৈরি।',
      en: 'Creates social carousels, short promo videos, captions, and schedules posts from one line.',
    },
    bestFor: {
      bn: 'সোশ্যাল মিডিয়া পোস্ট, ক্যারোজেল ও অটো শিডিউলিং',
      en: 'Social carousels, promo reels & auto-scheduling',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-jasper',
    name: 'Jasper AI',
    maker: 'Jasper',
    domain: 'jasper.ai',
    url: 'https://www.jasper.ai',
    category: 'marketing',
    brandColor: '#E11D48',
    pricing: 'paid',
    tagline: {
      bn: 'ব্র্যান্ড ভয়েস অনুযায়ী মার্কেটিং ক্যাম্পেইন, ল্যান্ডিং পেজ কপি, ইমেইল ও SEO ব্লগ।',
      en: 'Brand-trained marketing copywriting for campaigns, landing pages, and SEO blogs.',
    },
    bestFor: {
      bn: 'মার্কেটিং কপিরাইটিং, সেলস ফানেল ও ব্র্যান্ড কনটেন্ট',
      en: 'Marketing copywriting & brand campaign kits',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-manychat',
    name: 'ManyChat AI',
    maker: 'ManyChat',
    domain: 'manychat.com',
    url: 'https://manychat.com',
    category: 'marketing',
    brandColor: '#2563EB',
    pricing: 'freemium',
    tagline: {
      bn: 'ফেসবুক/ইনস্টাগ্রাম কমেন্টে "Prompt" লিখলেই ইনবক্সে অটোমেটিক আপনার ওয়েবসাইট লিংক পাঠিয়ে দেয়!',
      en: 'Auto-DMs your Rayhan AI Studio prompt link whenever a viewer comments a keyword on Facebook/Instagram!',
    },
    bestFor: {
      bn: 'ফেসবুক কমেন্ট-টু-DM অটোমেশন (প্রম্পট লিংক অটো পাঠানো)',
      en: 'Auto-DMing prompt library links from Facebook comments',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-buffer',
    name: 'Buffer AI Assistant',
    maker: 'Buffer',
    domain: 'buffer.com',
    url: 'https://buffer.com',
    category: 'marketing',
    brandColor: '#0F172A',
    pricing: 'freemium',
    tagline: {
      bn: 'একই কনটেন্ট ফেসবুক, ইউটিউব, লিংকডইন ও ইনস্টাগ্রামের জন্য আলাদা ফরম্যাটে সাজিয়ে শিডিউল করে।',
      en: 'Repurposes and schedules posts across Facebook, Instagram, YouTube, and LinkedIn.',
    },
    bestFor: {
      bn: 'মাল্টি-প্ল্যাটফর্ম কনটেন্ট শিডিউলিং ও ক্যাপশন রিরাইট',
      en: 'Multi-platform scheduling & caption repurposing',
    },
    banglaSupport: 'good',
  },

  // ===================== 8. FILES, PDF & SPREADSHEETS =====================
  {
    id: 'tool-julius',
    name: 'Julius AI',
    maker: 'Julius',
    domain: 'julius.ai',
    url: 'https://julius.ai',
    category: 'files',
    brandColor: '#4F46E5',
    pricing: 'freemium',
    tagline: {
      bn: 'Excel, CSV বা Google Sheets আপলোড করে চ্যাট করলেই চার্ট, গ্রাফ ও ডেটা অ্যানালাইসিস করে দেয়।',
      en: 'Upload Excel/CSV spreadsheets and chat to generate charts, forecasts, and cleaned tables.',
    },
    bestFor: {
      bn: 'এক্সেল/স্প্রেডশিট ডেটা অ্যানালাইসিস ও অটো চার্ট',
      en: 'Excel & CSV data analysis, cleaning & visual charts',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-chatpdf',
    name: 'ChatPDF',
    maker: 'ChatPDF',
    domain: 'chatpdf.com',
    url: 'https://www.chatpdf.com',
    category: 'files',
    brandColor: '#EF4444',
    pricing: 'freemium',
    tagline: {
      bn: 'যেকোনো PDF বই, কন্ট্রাক্ট বা রিপোর্ট আপলোড করে সাথে সাথে প্রশ্নোত্তর ও সারাংশ পান।',
      en: 'Drop any PDF book, report, or contract to chat and extract cited answers instantly.',
    },
    bestFor: {
      bn: 'দ্রুত PDF পড়া, সারাংশ ও পেজ-নম্বরসহ উত্তর',
      en: 'Instant PDF Q&A with page citations',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-rows',
    name: 'Rows AI',
    maker: 'Rows',
    domain: 'rows.com',
    url: 'https://rows.com',
    category: 'files',
    brandColor: '#6366F1',
    pricing: 'freemium',
    tagline: {
      bn: 'বিল্ট-ইন AI অ্যানালিস্টসহ আধুনিক স্প্রেডশিট—ফর্মুলা না জেনেই রিপোর্ট ও অটোমেশন।',
      en: 'Modern spreadsheet with built-in AI Analyst for automated insights, formulas, and live tables.',
    },
    bestFor: {
      bn: 'স্মার্ট স্প্রেডশিট, অটো ফর্মুলা ও বিজনেস ড্যাশবোর্ড',
      en: 'AI-powered spreadsheets & instant dashboards',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-copilot-excel',
    name: 'Microsoft Copilot (Excel & Office)',
    maker: 'Microsoft',
    domain: 'copilot.microsoft.com',
    url: 'https://copilot.microsoft.com',
    category: 'files',
    brandColor: '#2563EB',
    pricing: 'freemium',
    tagline: {
      bn: 'Excel ফর্মুলা, Pivot Table, Word ডকুমেন্ট ও PowerPoint স্লাইড সরাসরি AI দিয়ে তৈরি।',
      en: 'Automates Excel formulas, PivotTables, Word reports, and PowerPoint decks.',
    },
    bestFor: {
      bn: 'অফিস ফাইল, Excel ফর্মুলা ও প্রফেশনাল ডকুমেন্ট',
      en: 'Excel formulas, Word docs & Office productivity',
    },
    banglaSupport: 'good',
  },

  // ===================== 9. DESIGN & PRESENTATIONS =====================
  {
    id: 'tool-canva',
    name: 'Canva Magic Studio',
    maker: 'Canva',
    domain: 'canva.com',
    url: 'https://www.canva.com',
    category: 'design',
    brandColor: '#00C4CC',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'বাংলা ফন্টে ইউটিউব থাম্বনেইল, ফেসবুক পোস্টার, ব্যাকগ্রাউন্ড রিমুভ ও ম্যাজিক ডিজাইন।',
      en: 'All-in-one visual suite for Bangla thumbnails, posters, Magic Eraser, and social graphics.',
    },
    bestFor: {
      bn: 'বাংলা ইউটিউব থাম্বনেইল, পোস্টার ও সোশ্যাল ব্যানার',
      en: 'Bangla YouTube thumbnails, posters & graphics',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-gamma',
    name: 'Gamma AI',
    maker: 'Gamma',
    domain: 'gamma.app',
    url: 'https://gamma.app',
    category: 'design',
    brandColor: '#EA580C',
    pricing: 'freemium',
    tagline: {
      bn: 'এক মিনিটে টপিক থেকে পুরো ডিজাইন করা প্রেজেন্টেশন স্লাইড, পিচ ডেক ও ওয়েব পেজ।',
      en: 'Generates polished presentations, pitch decks, and visual docs from a single prompt.',
    },
    bestFor: {
      bn: 'ক্লাস/অফিস প্রেজেন্টেশন ও ক্লায়েন্ট পিচ ডেক',
      en: 'Instant slide decks & visual presentations',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-napkin',
    name: 'Napkin AI',
    maker: 'Napkin',
    domain: 'napkin.ai',
    url: 'https://www.napkin.ai',
    category: 'design',
    brandColor: '#F97316',
    pricing: 'freemium',
    tagline: {
      bn: 'সাধারণ টেক্সট পেস্ট করলেই ১ ক্লিকে চমৎকার ইনফোগ্রাফিক, ফ্লোচার্ট ও ডায়াগ্রাম বানায়।',
      en: 'Turns plain text into clean infographics, flowcharts, and visual diagrams in 1 click.',
    },
    bestFor: {
      bn: 'ভিডিওর ব্যাখ্যামূলক ইনফোগ্রাফিক ও ফ্লোচার্ট',
      en: 'Explainer video infographics & clean diagrams',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-recraft',
    name: 'Recraft AI',
    maker: 'Recraft',
    domain: 'recraft.ai',
    url: 'https://www.recraft.ai',
    category: 'design',
    brandColor: '#7C3AED',
    pricing: 'freemium',
    tagline: {
      bn: 'ভেক্টর SVG আইকন, ব্র্যান্ড লোগো, মকআপ এবং একদম সামঞ্জস্যপূর্ণ ইলাস্ট্রেশন সেট।',
      en: 'Generates editable SVG vector icons, logos, mockups, and cohesive brand illustrations.',
    },
    bestFor: {
      bn: 'লোগো, SVG আইকন সেট ও ব্র্যান্ড ডিজাইন',
      en: 'SVG vector icons, logos & brand kits',
    },
    banglaSupport: 'basic',
  },

  // ===================== 10. CODING & APP BUILDERS =====================
  {
    id: 'tool-aistudio',
    name: 'Google AI Studio',
    maker: 'Google',
    domain: 'aistudio.google.com',
    url: 'https://aistudio.google.com',
    category: 'coding',
    brandColor: '#2563EB',
    pricing: 'free',
    isViral: true,
    tagline: {
      bn: 'কোডিং না জেনেও প্রম্পট দিয়ে পূর্ণাঙ্গ ওয়েব অ্যাপ তৈরি ও ফ্রি Gemini API ব্যবহারের সেরা স্টুডিও।',
      en: 'Build complete web apps from prompts and test Gemini models with free API access.',
    },
    bestFor: {
      bn: 'প্রম্পট দিয়ে ওয়েবসাইট/অ্যাপ বানানো ও ফ্রি Gemini API',
      en: 'Prompt-to-app creation & free Gemini API testing',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-cursor',
    name: 'Cursor AI',
    maker: 'Anysphere',
    domain: 'cursor.com',
    url: 'https://www.cursor.com',
    category: 'coding',
    brandColor: '#0284C7',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'ডেভেলপারদের সবচেয়ে জনপ্রিয় AI কোড এডিটর—একসাথে অনেক ফাইল এডিট ও বাগ ফিক্স।',
      en: 'The #1 AI code editor with multi-file Composer, Tab autocomplete, and codebase Q&A.',
    },
    bestFor: {
      bn: 'প্রফেশনাল সফটওয়্যার ও ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট',
      en: 'Full-stack coding, refactoring & debugging',
    },
    banglaSupport: 'good',
    fullCourse: {
      badge_bn: 'Cursor কোডিং গাইড',
      badge_en: 'Cursor Coding Guide',
      overview: {
        bn: 'আপনি যদি নিজের আইডিয়া থেকে ওয়েবসাইট বা SaaS অ্যাপ বানাতে চান, Cursor এডিটর আপনার পুরো প্রজেক্ট বুঝে কোড লিখে ও ঠিক করে দেয়।',
        en: 'Cursor understands your entire codebase to build features, fix errors, and refactor across files cleanly.',
      },
      whatYouCanDo: [
        { bn: 'Agent মোডে বাংলা বা ইংরেজিতে ফিচার বর্ণনা করে পুরো পেজ তৈরি', en: 'Build multi-file features using natural prompts in Agent mode' },
        { bn: 'টার্মিনালের এরর কপি করে ১ ক্লিকে ডিবাগ করা', en: 'Fix build and runtime bugs with 1-click error diagnostics' },
      ],
      keyFeatures: [
        { bn: 'Agent / Composer, @Codebase কনটেক্সট ও Tab অটোকমপ্লিট', en: 'Multi-file Agent, @Codebase indexing & smart Tab predictions' },
      ],
      stepByStepMastery: [
        { bn: '১. ছোট ছোট ধাপে কাজ দিন—একসাথে পুরো প্রজেক্ট না বলে আগে একটি কম্পোনেন্ট বানিয়ে টেস্ট করুন।', en: '1. Break work into focused steps and verify each feature cleanly.' },
      ],
      proPrompts: [
        {
          label_bn: 'ক্লিন ফিচার বিল্ড প্রম্পট',
          label_en: 'Clean Feature Implementation Prompt',
          prompt: 'Read @Codebase structure first, then build a responsive prompt-card component with 1-click copy and category filter using existing Tailwind tokens without breaking current routes.',
        },
      ],
      bestPairedWith: ['Claude AI', 'Google AI Studio', 'GitHub Copilot'],
    },
  },
  {
    id: 'tool-bolt',
    name: 'Bolt.new',
    maker: 'StackBlitz',
    domain: 'bolt.new',
    url: 'https://bolt.new',
    category: 'coding',
    brandColor: '#0EA5E9',
    pricing: 'freemium',
    tagline: {
      bn: 'ব্রাউজারের ভেতরেই প্রম্পট লিখে তাৎক্ষণিক লাইভ ওয়েব অ্যাপ তৈরি ও ডিপ্লয়।',
      en: 'Prompt-to-full-stack web apps running live inside your browser.',
    },
    bestFor: {
      bn: 'দ্রুত প্রোটোটাইপ, পোর্টফোলিও ও ল্যান্ডিং পেজ',
      en: 'Rapid prototypes, portfolios & landing pages',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-github-copilot',
    name: 'GitHub Copilot',
    maker: 'GitHub',
    domain: 'github.com',
    url: 'https://github.com/features/copilot',
    category: 'coding',
    brandColor: '#1E293B',
    pricing: 'freemium',
    tagline: {
      bn: 'VS Code-এর ভেতরে ফ্রি টিয়ারসহ রিয়েল-টাইম কোড সাজেশন ও Pull Request সহায়তা।',
      en: 'Real-time VS Code autocomplete, chat, and GitHub workflow assistant with a free tier.',
    },
    bestFor: {
      bn: 'VS Code ইউজার ও GitHub টিম ডেভেলপমেন্ট',
      en: 'VS Code developers & GitHub workflows',
    },
    banglaSupport: 'good',
  },

  // ===================== 11. NEW 24 MASTER-PLAN AI TOOLS =====================
  // --- Video Generation (16 new tools) ---
  {
    id: 'tool-seedance',
    name: 'Seedance 2.5',
    maker: 'ByteDance Seed',
    domain: 'seed.bytedance.com',
    url: 'https://seed.bytedance.com/',
    category: 'video',
    brandColor: '#0F766E',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'ByteDance-এর সিনেমাটিক ভিডিও মডেল — মাল্টি-শট সিন ও নেটিভ অডিওসহ ১০৮০p আউটপুট।',
      en: 'ByteDance cinematic video model with multi-shot storytelling, native audio, and 1080p output.',
    },
    bestFor: {
      bn: 'মাল্টি-শট সিন, নেটিভ অডিও, ১০৮০p',
      en: 'Multi-shot scenes, native audio, 1080p cinema',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-wan-22',
    name: 'Wan 2.2',
    maker: 'Alibaba Tongyi',
    domain: 'wan.video',
    url: 'https://wan.video',
    category: 'video',
    brandColor: '#065F46',
    pricing: 'free',
    isViral: true,
    tagline: {
      bn: 'Alibaba-র ওপেন-সোর্স ভিডিও মডেল — ফ্রি এক্সপোর্টে কোনো ওয়াটারমার্ক নেই।',
      en: 'Alibaba open-source AI video model that runs locally or online with watermark-free exports.',
    },
    bestFor: {
      bn: 'নিজের কম্পিউটারে চালানো যায়; ফ্রি এক্সপোর্টে ওয়াটারমার্ক নেই',
      en: 'Open-source local/web video generation with zero watermark',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-vidu-q3',
    name: 'Vidu Q3',
    maker: 'ShengShu AI',
    domain: 'vidu.com',
    url: 'https://www.vidu.com',
    category: 'video',
    brandColor: '#D97706',
    pricing: 'freemium',
    tagline: {
      bn: 'গল্প ও স্টোরিবোর্ড থেকে একসাথে অনেক শট বানানোর AI ভিডিও প্ল্যাটফর্ম।',
      en: 'Storyboard-to-video AI generator that maintains character and plot continuity across shots.',
    },
    bestFor: {
      bn: 'একসাথে অনেক শট, গল্পের ধারাবাহিকতা ধরে রাখে (দিনে ৪০ ক্রেডিট ফ্রি)',
      en: 'Multi-shot storyboard continuity (40 free credits/day)',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-ltx-studio',
    name: 'LTX Studio',
    maker: 'Lightricks',
    domain: 'ltx.studio',
    url: 'https://ltx.studio',
    category: 'video',
    brandColor: '#B45309',
    pricing: 'freemium',
    tagline: {
      bn: 'পুরো সিন সাজিয়ে ভিডিও বানানোর AI স্টুডিও — ক্যামেরা ও ক্যারেক্টার নিয়ন্ত্রণ।',
      en: 'End-to-end AI filmmaking workspace controlling camera angles, characters, and full scenes.',
    },
    bestFor: {
      bn: 'ক্যামেরা, ক্যারেক্টার, সিন — সব একসাথে নিয়ন্ত্রণ (এককালীন ৮০০ ক্রেডিট ফ্রি)',
      en: 'Complete camera, character & scene control (800 one-time credits)',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-pixverse',
    name: 'PixVerse',
    maker: 'PixVerse AI',
    domain: 'pixverse.ai',
    url: 'https://pixverse.ai',
    category: 'video',
    brandColor: '#D97706',
    pricing: 'freemium',
    tagline: {
      bn: 'সোশ্যাল ভিডিও খুব দ্রুত বানানোর AI — কমিউনিটি ট্রেন্ড ও রিমিক্স ফিচারসহ।',
      en: 'Fast social-ready AI video creator with trending community effects and remixes.',
    },
    bestFor: {
      bn: 'কমিউনিটি ট্রেন্ড, রিমিক্স, ৫০ ক্রেডিট/দিন ফ্রি',
      en: 'Trending social reels, remixes & 50 free credits/day',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-aitwo',
    name: 'AITWO',
    maker: 'AITWO Studio',
    domain: 'aitwo.co',
    url: 'https://aitwo.co',
    category: 'video',
    brandColor: '#0F766E',
    pricing: 'freemium',
    tagline: {
      bn: 'এক জায়গায় ৬+ ভিডিও মডেল — Sora, Veo, Kling ও Hailuo এক ড্যাশবোর্ডে।',
      en: 'Unified creative studio combining 6+ top AI video models like Sora, Veo, Kling, and Hailuo.',
    },
    bestFor: {
      bn: 'Sora, Veo, Kling, Hailuo — একটাই জায়গা থেকে সব মডেল চেষ্টা করা যায়',
      en: 'Testing 6+ leading video models from one workspace',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-synthesia',
    name: 'Synthesia',
    maker: 'Synthesia',
    domain: 'synthesia.io',
    url: 'https://www.synthesia.io',
    category: 'video',
    brandColor: '#0D9488',
    pricing: 'freemium',
    tagline: {
      bn: 'AI অ্যাভাটার দিয়ে প্রফেশনাল প্রেজেন্টেশন, কোর্স ও ট্রেনিং ভিডিও।',
      en: 'Enterprise AI avatar video studio with lip-sync across 140+ languages.',
    },
    bestFor: {
      bn: '১৪০+ ভাষায় লিপ-সিঙ্ক, কোর্স ও ট্রেনিং ভিডিও',
      en: '140+ language lip-sync courses & training videos',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-pictory',
    name: 'Pictory',
    maker: 'Pictory AI',
    domain: 'pictory.ai',
    url: 'https://pictory.ai',
    category: 'video',
    brandColor: '#B45309',
    pricing: 'freemium',
    pricingLabel_bn: 'ফ্রি ট্রায়াল+প্রিমিয়াম',
    tagline: {
      bn: 'লেখা বা ব্লগ থেকে স্বয়ংক্রিয় ভিডিও এবং লং ভিডিও থেকে শর্টস তৈরি।',
      en: 'Turns blogs, scripts, and long recordings into captioned short-form videos.',
    },
    bestFor: {
      bn: 'লং ভিডিও থেকে শর্টস, অটো-ক্যাপশন; ১৪ দিন ট্রায়াল',
      en: 'Blog-to-video, long-to-shorts & auto-captions (14-day trial)',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-invideo-ai',
    name: 'InVideo AI',
    maker: 'InVideo',
    domain: 'invideo.io',
    url: 'https://invideo.io',
    category: 'video',
    brandColor: '#0F766E',
    pricing: 'freemium',
    tagline: {
      bn: 'একটি প্রম্পট দিলেই স্ক্রিপ্ট, স্টক ফুটেজ ও ভয়েসসহ সম্পূর্ণ ভিডিও।',
      en: 'Prompt-to-complete video generator with script, voiceover, and stock media combined.',
    },
    bestFor: {
      bn: 'স্ক্রিপ্ট + স্টক ফুটেজ + ভয়েস একসাথে; ফ্রি সাপ্তাহিক লিমিট',
      en: 'Full faceless videos from a single text prompt',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-lumen5',
    name: 'Lumen5',
    maker: 'Lumen5',
    domain: 'lumen5.com',
    url: 'https://lumen5.com',
    category: 'video',
    brandColor: '#1E293B',
    pricing: 'freemium',
    tagline: {
      bn: 'ব্লগ বা স্ক্রিপ্ট থেকে সহজেই ব্র্যান্ডেড স্টক ভিডিও বানানোর প্ল্যাটফর্ম।',
      en: 'Transforms articles and scripts into crisp social videos with matched stock clips.',
    },
    bestFor: {
      bn: 'ব্লগ/স্ক্রিপ্ট থেকে স্টক ভিডিও; মাসে ৫ ভিডিও ফ্রি',
      en: 'Script-to-stock video creation (5 free videos/month)',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-fliki',
    name: 'Fliki',
    maker: 'Fliki AI',
    domain: 'fliki.ai',
    url: 'https://fliki.ai',
    category: 'video',
    brandColor: '#D97706',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'টেক্সট থেকে ভিডিও + AI ভয়েস — ফেসলেস ইউটিউব চ্যানেলের জন্য সেরা।',
      en: 'Text-to-video engine with lifelike AI voices built for fast faceless channels.',
    },
    bestFor: {
      bn: 'ফেসলেস চ্যানেলের জন্য সেরা; মাসে ৩ ক্রেডিট ফ্রি',
      en: 'Best for faceless channels (3 free credits/month)',
    },
    banglaSupport: 'excellent',
  },
  {
    id: 'tool-veed',
    name: 'VEED',
    maker: 'VEED.io',
    domain: 'veed.io',
    url: 'https://www.veed.io',
    category: 'video',
    brandColor: '#0F766E',
    pricing: 'freemium',
    tagline: {
      bn: 'অনলাইন ভিডিও এডিটর — সাবটাইটেল, ট্রান্সলেশন ও AI এডিট সরাসরি ব্রাউজারে।',
      en: 'Browser-based AI video editor with instant subtitles, translation, and clean audio tools.',
    },
    bestFor: {
      bn: 'সাবটাইটেল, ট্রান্সলেশন, AI এডিট — ব্রাউজারেই চলে',
      en: 'Browser subtitles, translation & quick AI video edits',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-kapwing',
    name: 'Kapwing',
    maker: 'Kapwing',
    domain: 'kapwing.com',
    url: 'https://www.kapwing.com',
    category: 'video',
    brandColor: '#B45309',
    pricing: 'freemium',
    tagline: {
      bn: 'অনলাইন এডিটর — মিম, রিলস ও অটো-ক্যাপশন বানানোর সহজ ওয়ার্কস্পেস।',
      en: 'Collaborative online editor for memes, reels, resizing, and auto-captions.',
    },
    bestFor: {
      bn: 'মিম, রিলস, অটো-ক্যাপশন; ফ্রি ১০ ক্রেডিট',
      en: 'Memes, reels & auto-captions (10 free credits)',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-zebracat',
    name: 'Zebracat',
    maker: 'Zebracat AI',
    domain: 'zebracat.ai',
    url: 'https://www.zebracat.ai',
    category: 'video',
    brandColor: '#D97706',
    pricing: 'freemium',
    tagline: {
      bn: 'স্ক্রিপ্ট দিলেই খুব দ্রুত ফেসলেস শর্টস ও রিলস বানানোর AI টুল।',
      en: 'Ultra-fast AI generator turning scripts and prompts into faceless short-form videos.',
    },
    bestFor: {
      bn: 'স্ক্রিপ্ট দিলেই ভিডিও; ফ্রি ৫টি ভিডিও (৩০ সেকেন্ড)',
      en: 'Fast faceless shorts (5 free 30s videos)',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-adobe-firefly',
    name: 'Adobe Firefly',
    maker: 'Adobe',
    domain: 'firefly.adobe.com',
    url: 'https://firefly.adobe.com',
    category: 'video',
    brandColor: '#B91C1C',
    pricing: 'freemium',
    tagline: {
      bn: 'কমার্শিয়াল-সেফ ছবি ও ভিডিও — লাইসেন্স করা ডেটায় ট্রেনিং, কপিরাইট ঝামেলা নেই।',
      en: 'Commercially safe AI image and video suite trained on licensed Adobe Stock data.',
    },
    bestFor: {
      bn: 'কপিরাইট ঝামেলা নেই, ব্যবসার কাজে নিরাপদ',
      en: 'Copyright-safe images & video for client & commercial work',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-youtube-create',
    name: 'YouTube Create',
    maker: 'Google / YouTube',
    domain: 'youtube.com',
    url: 'https://play.google.com/store/apps/details?id=com.google.android.apps.youtube.producer',
    category: 'video',
    brandColor: '#B91C1C',
    pricing: 'free',
    isViral: true,
    tagline: {
      bn: 'গুগলের ফ্রি মোবাইল ভিডিও এডিটিং অ্যাপ — Gemini Omni দিয়ে ফ্রিতে ভিডিও বানানো যায়।',
      en: 'Official free YouTube mobile editor with built-in Gemini Omni AI video generation.',
    },
    bestFor: {
      bn: 'ফোনেই এডিট; Gemini Omni দিয়ে ফ্রিতে ভিডিও বানানো যায়',
      en: 'Free mobile editing + Gemini Omni AI video creation',
    },
    banglaSupport: 'excellent',
  },

  // --- Writing & SEO (3 new tools under chat) ---
  {
    id: 'tool-grammarly',
    name: 'Grammarly',
    maker: 'Grammarly',
    domain: 'grammarly.com',
    url: 'https://www.grammarly.com',
    category: 'chat',
    brandColor: '#0F766E',
    pricing: 'freemium',
    tagline: {
      bn: 'ইংরেজি লেখা নির্ভুল করার সেরা AI — গ্রামার, টোন ও বানান এক ক্লিকে ঠিক।',
      en: 'AI writing assistant that polishes English grammar, clarity, spelling, and tone instantly.',
    },
    bestFor: {
      bn: 'গ্রামার, টোন, বানান — এক ক্লিকে ঠিক',
      en: 'Instant English grammar, tone & spell check',
    },
    banglaSupport: 'basic',
  },
  {
    id: 'tool-surfer-seo',
    name: 'Surfer SEO',
    maker: 'Surfer',
    domain: 'surferseo.com',
    url: 'https://surferseo.com',
    category: 'chat',
    brandColor: '#D97706',
    pricing: 'paid',
    tagline: {
      bn: 'গুগলে র‍্যাংক করার মতো আর্টিকেল ও ব্লগ লেখার ডেটা-ড্রিভেন SEO টুল।',
      en: 'Data-driven SEO writing platform scoring 500+ on-page ranking factors.',
    },
    bestFor: {
      bn: 'কীওয়ার্ড বিশ্লেষণ, ৫০০+ র‍্যাংকিং ফ্যাক্টর',
      en: 'Keyword research & 500+ Google ranking factor optimization',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-copy-ai',
    name: 'Copy.ai',
    maker: 'Copy.ai',
    domain: 'copy.ai',
    url: 'https://www.copy.ai',
    category: 'chat',
    brandColor: '#0D9488',
    pricing: 'freemium',
    tagline: {
      bn: 'মার্কেটিং কপি, অ্যাড, ইমেইল ও প্রোডাক্ট ডেসক্রিপশন দ্রুত লেখার AI।',
      en: 'AI copywriting workflows for ads, sales emails, and high-converting product descriptions.',
    },
    bestFor: {
      bn: 'অ্যাড কপি, ইমেইল, প্রোডাক্ট ডেসক্রিপশন',
      en: 'Ad copy, emails & product descriptions',
    },
    banglaSupport: 'good',
  },

  // --- Social Media & Repurpose (4 new tools under marketing) ---
  {
    id: 'tool-flick',
    name: 'Flick',
    maker: 'Flick Social',
    domain: 'flick.social',
    url: 'https://www.flick.social',
    category: 'marketing',
    brandColor: '#D97706',
    pricing: 'freemium',
    tagline: {
      bn: 'সোশ্যাল মিডিয়া ক্যাপশন, হ্যাশট্যাগ ও পোস্ট শিডিউল করার AI অ্যাসিস্ট্যান্ট।',
      en: 'AI social media assistant for captions, researched hashtags, and automated scheduling.',
    },
    bestFor: {
      bn: 'AI ক্যাপশন, হ্যাশট্যাগ, পোস্ট শিডিউল',
      en: 'AI captions, hashtag sets & post scheduling',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-castmagic',
    name: 'Castmagic',
    maker: 'Castmagic',
    domain: 'castmagic.io',
    url: 'https://www.castmagic.io',
    category: 'marketing',
    brandColor: '#0F766E',
    pricing: 'freemium',
    tagline: {
      bn: 'একটা লং ভিডিও বা পডকাস্ট থেকে ব্লগ, পোস্ট, নোটস ও ক্যাপশন এক ক্লিকে।',
      en: 'Repurposes long videos and podcasts into blogs, social posts, show notes, and captions.',
    },
    bestFor: {
      bn: 'পডকাস্ট/ভিডিও থেকে ব্লগ, পোস্ট, নোটস, ক্যাপশন — এক ক্লিকে',
      en: '1-click long-video repurposing into posts & notes',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-captions',
    name: 'Captions',
    maker: 'Captions AI',
    domain: 'captions.ai',
    url: 'https://www.captions.ai',
    category: 'marketing',
    brandColor: '#1E293B',
    pricing: 'freemium',
    isViral: true,
    tagline: {
      bn: 'অটো-এডিট, আই-কনট্যাক্ট ফিক্স ও ভাইরাল ক্যাপশন স্টাইল বানানোর জনপ্রিয় অ্যাপ।',
      en: 'Creator studio for AI eye-contact correction, auto-zooms, and viral talking-head captions.',
    },
    bestFor: {
      bn: 'আই-কনট্যাক্ট ঠিক করা, অটো-জুম, ভাইরাল ক্যাপশন স্টাইল',
      en: 'AI eye-contact fix, auto-zoom & viral captions',
    },
    banglaSupport: 'good',
  },
  {
    id: 'tool-instagram-edits',
    name: 'Instagram Edits',
    maker: 'Meta / Instagram',
    domain: 'instagram.com',
    url: 'https://www.instagram.com',
    category: 'marketing',
    brandColor: '#D97706',
    pricing: 'free',
    visitNote_bn: 'অ্যাপ স্টোর / প্লে স্টোরে "Instagram Edits" লিখে খুঁজুন',
    tagline: {
      bn: 'ইনস্টাগ্রামের নিজস্ব ফ্রি ভিডিও এডিটর — রিলস এডিট ও অটো-ক্যাপশন সম্পূর্ণ ফ্রি।',
      en: 'Instagram’s official free mobile Reels editor with clean timeline tools and auto-captions.',
    },
    bestFor: {
      bn: 'রিলস এডিট, অটো-ক্যাপশন — সম্পূর্ণ ফ্রি',
      en: '100% free Reels editing & auto-captions',
    },
    banglaSupport: 'excellent',
  },

  // --- Budget All-in-One (1 new tool under budget-models) ---
  {
    id: 'tool-vosu-ai',
    name: 'Vosu AI',
    maker: 'Vosu AI',
    domain: 'vosu.ai',
    url: 'https://vosu.ai',
    category: 'budget-models',
    brandColor: '#D97706',
    pricing: 'pay-per-use',
    isViral: true,
    tagline: {
      bn: 'এক ক্রেডিটেই সেরা ইমেজ, ভিডিও ও অডিও মডেল — মাসিক সাবস্ক্রিপশন ছাড়াই।',
      en: 'Pay-as-you-go access to top image, video, and audio AI models starting at $1 with non-expiring credits.',
    },
    bestFor: {
      bn: '$১ থেকে শুরু; মাসিক প্ল্যান নেই — ক্রেডিট কখনো শেষ হয় না',
      en: 'Starts at $1, no monthly plan, credits never expire',
    },
    banglaSupport: 'good',
  },
];

export function getCategoryMeta(id: StudioCategoryId): StudioCategoryMeta {
  return STUDIO_CATEGORIES.find((c) => c.id === id) ?? STUDIO_CATEGORIES[0];
}

export function filterStudioTools(
  tools: StudioAiTool[],
  category: StudioCategoryId | 'all',
  query: string,
  pricing: 'all' | 'free' | 'freemium' | 'paid' | 'pay-per-use' = 'all',
  onlyWithCourse = false
): StudioAiTool[] {
  const q = query.trim().toLowerCase();
  return tools.filter((t) => {
    if (category !== 'all' && t.category !== category) return false;
    if (pricing !== 'all' && t.pricing !== pricing) return false;
    if (onlyWithCourse && !t.fullCourse) return false;
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.maker.toLowerCase().includes(q) ||
      t.tagline.bn.toLowerCase().includes(q) ||
      t.tagline.en.toLowerCase().includes(q) ||
      t.bestFor.bn.toLowerCase().includes(q) ||
      t.bestFor.en.toLowerCase().includes(q)
    );
  });
}
