import type { BilingualText } from './types';

export type ModelCategoryId =
  | 'chat'
  | 'image'
  | 'video'
  | 'coding'
  | 'audio'
  | 'research'
  | 'design';

export interface AiModelCategoryMeta {
  id: ModelCategoryId;
  title_bn: string;
  title_en: string;
  subtitle_bn: string;
  subtitle_en: string;
  icon: string;
  quickSummary_bn: string;
  quickSummary_en: string;
}

export interface AiModelEntry {
  id: string;
  name: string;
  maker: string;
  category: ModelCategoryId;
  bestForBadge_bn: string;
  bestForBadge_en: string;
  tagline: BilingualText;
  whyChoose: BilingualText;
  strengths: BilingualText[];
  watchOut: BilingualText;
  banglaSupport: 'excellent' | 'good' | 'basic';
  banglaNote: BilingualText;
  pricingTier: 'free' | 'freemium' | 'paid';
  pricingNote: BilingualText;
  studentTip: BilingualText;
  idealForGoals: string[];
  websiteUrl: string;
}

export interface StudentGoalPreset {
  id: string;
  label_bn: string;
  label_en: string;
  recommendedModelIds: string[];
  advice: BilingualText;
}

export const AI_MODEL_CATEGORIES: AiModelCategoryMeta[] = [
  {
    id: 'chat',
    title_bn: 'চ্যাট ও লেখালেখি',
    title_en: 'Chat & Writing',
    subtitle_bn: 'ChatGPT, Gemini, Claude, DeepSeek, Perplexity — কোনটা কোন কাজে সেরা?',
    subtitle_en: 'ChatGPT, Gemini, Claude, DeepSeek, Perplexity — which excels at what?',
    icon: 'MessageSquare',
    quickSummary_bn:
      'সব চ্যাট AI একরকম নয়। সাধারণ কাজ ও ভয়েস চ্যাটে ChatGPT, দীর্ঘ নোটস ও বাংলা/গুগল কাজে Gemini, আর নিখুঁত লেখা ও কোডিংয়ে Claude এগিয়ে।',
    quickSummary_en:
      'Not all chat AIs are alike: ChatGPT shines for all-round tasks & voice, Gemini excels at long docs & Google workflows, and Claude leads in natural writing & coding.',
  },
  {
    id: 'image',
    title_bn: 'ইমেজ ও পোস্টার তৈরি',
    title_en: 'Image & Poster',
    subtitle_bn: 'Midjourney, Google Imagen, GPT Image, Ideogram, Flux — ছবির জন্য কোনটা সেরা?',
    subtitle_en: 'Midjourney, Google Imagen, GPT Image, Ideogram, Flux compared clearly.',
    icon: 'Image',
    quickSummary_bn:
      'সিনেমাটিক আর্টের জন্য Midjourney, ছবির ভেতর স্পষ্ট টেক্সট ও পোস্টারের জন্য Ideogram বা GPT Image, আর বাস্তবসম্মত ফটো ও এডিটিংয়ে Google Imagen সেরা।',
    quickSummary_en:
      'Pick Midjourney for cinematic art, Ideogram or GPT Image for crisp poster text, and Google Imagen / Gemini for realistic photography & fast edits.',
  },
  {
    id: 'video',
    title_bn: 'ভিডিও ও অ্যানিমেশন',
    title_en: 'Video & Motion',
    subtitle_bn: 'Google Veo, Sora, Runway, Kling, HeyGen — কোন ভিডিও AI কখন ব্যবহার করবেন?',
    subtitle_en: 'Google Veo, Sora, Runway, Kling, HeyGen — pick the right video engine.',
    icon: 'Video',
    quickSummary_bn:
      'সিনেমাটিক দৃশ্য ও সাউন্ডসহ ভিডিওতে Google Veo, কন্ট্রোলড এডিটিংয়ে Runway, স্মুথ মোশনে Kling, আর উপস্থাপক (Avatar) ভিডিওতে HeyGen সেরা।',
    quickSummary_en:
      'Use Google Veo for cinematic audio-video, Runway for creative director controls, Kling for smooth human motion, and HeyGen for presenter avatars.',
  },
  {
    id: 'coding',
    title_bn: 'কোডিং ও ওয়েবসাইট',
    title_en: 'Coding & Apps',
    subtitle_bn: 'Cursor, Claude Code, GitHub Copilot, Google AI Studio, Bolt — ডেভেলপমেন্ট গাইড',
    subtitle_en: 'Cursor, Claude Code, GitHub Copilot, Google AI Studio, Bolt compared.',
    icon: 'Code2',
    quickSummary_bn:
      'কোড না জেনেও দ্রুত ওয়েব অ্যাপ বানাতে Google AI Studio বা Bolt; আর প্রফেশনাল কোড এডিটরে কাজ করতে Cursor ও Claude Code সবচেয়ে জনপ্রিয়।',
    quickSummary_en:
      'Build web apps from prompts with Google AI Studio or Bolt; edit real multi-file repositories with Cursor, GitHub Copilot, and Claude Code.',
  },
  {
    id: 'audio',
    title_bn: 'ভয়েস, অডিও ও মিউজিক',
    title_en: 'Voice & Music',
    subtitle_bn: 'ElevenLabs, Suno, Udio, NotebookLM Audio — কণ্ঠ ও গানের সেরা AI',
    subtitle_en: 'ElevenLabs, Suno, Udio, NotebookLM Audio for voiceovers & soundtracks.',
    icon: 'Mic',
    quickSummary_bn:
      'বাস্তবসম্মত ভয়েসওভার ও ডাবিংয়ের জন্য ElevenLabs, সম্পূর্ণ গান ও ব্যাকগ্রাউন্ড মিউজিকের জন্য Suno, আর নোটস থেকে পডকাস্ট বানাতে NotebookLM সেরা।',
    quickSummary_en:
      'ElevenLabs leads lifelike voiceovers & dubbing, Suno creates full custom songs, and NotebookLM turns study notes into engaging audio overviews.',
  },
  {
    id: 'research',
    title_bn: 'পড়াশোনা ও গবেষণা',
    title_en: 'Study & Research',
    subtitle_bn: 'NotebookLM, Perplexity, Elicit, Consensus — শিক্ষার্থী ও গবেষকদের সেরা সঙ্গী',
    subtitle_en: 'NotebookLM, Perplexity, Elicit, Consensus for verified study & papers.',
    icon: 'GraduationCap',
    quickSummary_bn:
      'নিজের PDF ও ক্লাস নোটস থেকে পড়ার জন্য NotebookLM (বিনা হ্যালুসিনেশনে), আর সোর্স-লিংকসহ লাইভ তথ্য খুঁজতে Perplexity সবচেয়ে নির্ভরযোগ্য।',
    quickSummary_en:
      'Study directly from your own PDFs with NotebookLM, and search live web facts with inline citations using Perplexity or Elicit.',
  },
  {
    id: 'design',
    title_bn: 'প্রেজেন্টেশন ও ডিজাইন',
    title_en: 'Slides & Design',
    subtitle_bn: 'Gamma, Canva Magic Studio, Napkin AI, Framer — স্লাইড ও ভিজ্যুয়াল ডিজাইন',
    subtitle_en: 'Gamma, Canva Magic Studio, Napkin AI, Framer for instant visual design.',
    icon: 'Palette',
    quickSummary_bn:
      'মিনিটেই গোছানো প্রেজেন্টেশন স্লাইড বানাতে Gamma, সোশ্যাল পোস্টার ও ব্যানারে Canva Magic, আর লেখা থেকে ডায়াগ্রাম বানাতে Napkin AI দারুণ।',
    quickSummary_en:
      'Generate polished decks in minutes with Gamma, design social graphics in Canva Magic, and turn text into clear diagrams with Napkin AI.',
  },
];

export const AI_MODELS_CATALOG: AiModelEntry[] = [
  // ===================== CHAT & WRITING =====================
  {
    id: 'model-chatgpt',
    name: 'ChatGPT',
    maker: 'OpenAI',
    category: 'chat',
    bestForBadge_bn: 'অল-রাউন্ডার ও দৈনন্দিন সহকারী',
    bestForBadge_en: 'Best All-Rounder & Voice Assistant',
    tagline: {
      bn: 'লেখালেখি, ব্রেইনস্টর্মিং, ছবি তৈরি, ডেটা বিশ্লেষণ এবং লাইভ ভয়েস চ্যাট—সব এক ছাদের নিচে।',
      en: 'Writing, brainstorming, image creation, file analysis, and natural voice chat in one place.',
    },
    whyChoose: {
      bn: 'যখন একটি মাত্র অ্যাপেই প্রায় সব ধরনের সাধারণ কাজ (আইডিয়া, ইমেইল, ছবি, ভয়েস প্র্যাকটিস, ওয়েব সার্চ) দ্রুত করতে চান।',
      en: 'Choose when you want one versatile workspace for ideas, drafting, voice practice, web search, and quick visuals.',
    },
    strengths: [
      { bn: 'অল-ইন-ওয়ান সুবিধা: চ্যাট, ওয়েব সার্চ, ছবি তৈরি ও ভয়েস মোড একসাথে', en: 'All-in-one: chat, web search, image generation, and voice mode' },
      { bn: 'জটিল যুক্তি ও ধাপে ধাপে গণিত সমাধানে Reasoning মডেল অত্যন্ত শক্তিশালী', en: 'Strong step-by-step math and logic via reasoning models' },
      { bn: 'ইংরেজি স্পোকেন প্র্যাকটিসের জন্য লাইভ ভয়েস চ্যাট দারুণ কার্যকর', en: 'Natural real-time voice mode ideal for spoken English practice' },
    ],
    watchOut: {
      bn: 'বড় ফাইল বা দীর্ঘ বাংলা প্রবন্ধে মাঝে মাঝে সাধারণ (generic) ধাঁচের লেখা দেয়; স্পষ্ট নির্দেশনা (Prompt) দিলে ভালো ফল আসে।',
      en: 'Can sound slightly formulaic on long essays unless you give clear tone and structure guidelines.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'খুব ভালো বাংলা বোঝে ও লেখে; অনুবাদ ও ব্যাখ্যায় সহজবোধ্য।',
      en: 'Strong Bangla comprehension and clear explanations.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি ভার্সনে দৈনিক সীমিত ব্যবহার; প্লাস প্ল্যানে বাড়তি লিমিট।',
      en: 'Generous free tier with usage limits; Plus unlocks higher caps.',
    },
    studentTip: {
      bn: 'অ্যাসাইনমেন্টের কঠিন টপিক সহজ উদাহরণ দিয়ে বুঝতে ও ভাইভা/ইংরেজি স্পোকেন প্র্যাকটিস করতে ব্যবহার করুন।',
      en: 'Use it to break down tough exam concepts with analogies and rehearse interview or spoken English Q&A.',
    },
    idealForGoals: ['study', 'bangla-writing', 'everyday'],
    websiteUrl: 'https://chatgpt.com',
  },
  {
    id: 'model-gemini',
    name: 'Google Gemini',
    maker: 'Google',
    category: 'chat',
    bestForBadge_bn: 'বড় নোটস, মাল্টিমোডাল ও গুগল ওয়ার্কস্পেস',
    bestForBadge_en: 'Best for Long Context, PDFs, Video & Google Docs',
    tagline: {
      bn: 'বিশাল কনটেক্সট উইন্ডো, ইউটিউব/পিডিএফ বিশ্লেষণ এবং বাংলা ভাষায় সাবলীল দক্ষতা।',
      en: 'Massive context window for analyzing whole books, PDFs, YouTube videos, and Google Workspace files.',
    },
    whyChoose: {
      bn: 'যখন বড় PDF বই, লেকচার ভিডিও, ছবি বা গুগল ডকস/ড্রাইভের ফাইল সরাসরি বিশ্লেষণ করে দ্রুত নোটস ও বাংলা সারাংশ চান।',
      en: 'Choose when working with long textbooks, lecture videos, multilingual Bangla tasks, or Google Docs & Drive.',
    },
    strengths: [
      { bn: 'অনেক বড় PDF, বই বা পুরো কোডবেস একবারে পড়ে সারসংক্ষেপ করতে পারে', en: 'Huge context window handles full textbooks, PDFs, and videos at once' },
      { bn: 'বাংলা ভাষার প্রাকৃতিক প্রকাশভঙ্গি ও অনুবাদে অত্যন্ত সাবলীল', en: 'Natural, fluent Bangla phrasing and accurate translation' },
      { bn: 'Google Search, YouTube, Docs ও Drive-এর সাথে সরাসরি সংযুক্তি', en: 'Seamless integration with Google Search, YouTube, Docs, and Drive' },
    ],
    watchOut: {
      bn: 'খুব নির্দিষ্ট ফরম্যাটিং চাইলে উদাহরণসহ স্পষ্ট প্রম্পট দিলে আরও নির্ভুল আউটপুট পাওয়া যায়।',
      en: 'Providing an example output format helps keep structured formatting tightly consistent.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলা শব্দচয়ন, ব্যাকরণ ও প্রাসঙ্গিক ব্যাখ্যায় অন্যতম সেরা।',
      en: 'Top-tier Bangla fluency, vocabulary, and contextual accuracy.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রিতে শক্তিশালী ব্যবহার; Google AI Studio-তেও শিক্ষার্থীদের জন্য দারুণ ফ্রি অ্যাক্সেস।',
      en: 'Strong free tier; Google AI Studio also offers generous learning access.',
    },
    studentTip: {
      bn: 'পুরো অধ্যায়ের PDF আপলোড করে “এখান থেকে ২০টি গুরুত্বপূর্ণ প্রশ্ন ও সহজ বাংলায় নোটস বানাও” বলুন।',
      en: 'Upload an entire chapter PDF and ask for key exam questions, flashcards, and concise Bangla study notes.',
    },
    idealForGoals: ['study', 'bangla-writing', 'coding', 'everyday'],
    websiteUrl: 'https://gemini.google.com',
  },
  {
    id: 'model-claude',
    name: 'Claude',
    maker: 'Anthropic',
    category: 'chat',
    bestForBadge_bn: 'প্রাকৃতিক লেখালেখি ও প্রো-কোডিং',
    bestForBadge_en: 'Best for Human-Like Writing & Clean Code',
    tagline: {
      bn: 'সবচেয়ে স্বাভাবিক ও মানবিক ধাঁচের লেখালেখি, গভীর বিশ্লেষণ এবং পরিচ্ছন্ন কোডিংয়ে অসাধারণ।',
      en: 'Renowned for nuanced, human-sounding prose, careful document reasoning, and clean software engineering.',
    },
    whyChoose: {
      bn: 'যখন রোবোটিক নয় বরং মানুষের মতো সুন্দর প্রবন্ধ, গল্প, ব্লগ, ইউটিউব স্ক্রিপ্ট বা নির্ভুল সফটওয়্যার কোড লিখতে চান।',
      en: 'Choose when writing essays, stories, scripts, or production-grade code where tone and precision matter most.',
    },
    strengths: [
      { bn: 'লেখার মান সবচেয়ে প্রাকৃতিক—অতিরিক্ত কৃত্রিম বা রোবোটিক মনে হয় না', en: 'Most natural editorial voice—avoids cliché AI phrasing' },
      { bn: 'প্রোগ্রামিং, ডিবাগিং ও লম্বা আর্কিটেকচার বোঝায় শীর্ষস্থানীয়', en: 'Industry-leading code quality, refactoring, and debugging' },
      { bn: 'Artifacts ফিচারে সরাসরি ইন্টার‌্যাকটিভ ডায়াগ্রাম, চার্ট ও ওয়েব প্রিভিউ দেখায়', en: 'Artifacts renders live interactive charts, diagrams, and web previews' },
    ],
    watchOut: {
      bn: 'ফ্রি ভার্সনে মেসেজ লিমিট তুলনামূলক দ্রুত শেষ হয়ে যেতে পারে এবং সরাসরি ইমেজ জেনারেট করে না।',
      en: 'Free message limits fill up faster during long chats, and it does not natively generate raster images.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলা সাহিত্যধর্মী ও প্রাঞ্জল গদ্য লেখায় খুব ভালো মান বজায় রাখে।',
      en: 'Produces clean, thoughtful, and well-structured Bangla prose.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রিতে ব্যবহার করা যায়; প্রো প্ল্যানে দীর্ঘ প্রজেক্ট ও বাড়তি লিমিট।',
      en: 'Free tier available; Pro unlocks higher limits and Projects.',
    },
    studentTip: {
      bn: 'ইউটিউব ভিডিওর স্ক্রিপ্ট, রিসার্চ পেপারের ড্রাফট বা প্রোগ্রামিং অ্যাসাইনমেন্টের ভুল ধরতে Claude দারুণ।',
      en: 'Use Claude to polish essay flow, write engaging scripts, or review your code for logical bugs.',
    },
    idealForGoals: ['bangla-writing', 'coding', 'content-script'],
    websiteUrl: 'https://claude.ai',
  },
  {
    id: 'model-deepseek',
    name: 'DeepSeek',
    maker: 'DeepSeek',
    category: 'chat',
    bestForBadge_bn: 'ফ্রি ডিপ রিজনিং ও গণিত/লজিক',
    bestForBadge_en: 'Best Free Deep Reasoning & Math Logic',
    tagline: {
      bn: 'ওপেন-ওয়েট রিজনিং মডেল যা গণিত, পদার্থবিজ্ঞান ও কোডিং লজিকে দারুণ শক্তিশালী এবং সাশ্রয়ী।',
      en: 'Open-weight reasoning powerhouse excelling at math, algorithmic logic, and STEM step-by-step breakdowns.',
    },
    whyChoose: {
      bn: 'যখন ফ্রিতে গভীর যুক্তি বিশ্লেষণ (DeepThink), গণিতের প্রমাণ বা অ্যালগরিদম ধাপে ধাপে বুঝতে চান।',
      en: 'Choose for free transparent chain-of-thought reasoning on math, physics, and competitive programming.',
    },
    strengths: [
      { bn: 'DeepThink মোডে কীভাবে ভাবছে তা ধাপে ধাপে দেখায়—শেখার জন্য দারুণ', en: 'Shows transparent step-by-step reasoning in DeepThink mode' },
      { bn: 'গণিত, বিজ্ঞান ও কম্পিটিটিভ প্রোগ্রামিংয়ে উচ্চ নির্ভুলতা', en: 'High accuracy on math olympiad, STEM, and coding logic' },
      { bn: 'বিনামূল্যেই শক্তিশালী রিজনিং ব্যবহারের সুযোগ', en: 'Generous free access to top-tier reasoning capabilities' },
    ],
    watchOut: {
      bn: 'সংবেদনশীল ব্যক্তিগত বা প্রাতিষ্ঠানিক তথ্য শেয়ার করা থেকে বিরত থাকুন; মাঝে মাঝে সার্ভার ব্যস্ত থাকতে পারে।',
      en: 'Avoid pasting private/sensitive data; servers can experience peak-hour slowdowns.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'বাংলা ভালো বোঝে, তবে ইংরেজি ও গণিতের ব্যাখ্যায় সবচেয়ে সেরা।',
      en: 'Good Bangla comprehension; strongest in English & STEM notation.',
    },
    pricingTier: 'free',
    pricingNote: {
      bn: 'ওয়েব ও অ্যাপে সম্পূর্ণ ফ্রি ব্যবহারের সুযোগ রয়েছে।',
      en: 'Free web and mobile access; very low API cost.',
    },
    studentTip: {
      bn: 'কঠিন গণিত বা ডেটা স্ট্রাকচার সমস্যার সমাধান কেবল উত্তর না দেখে এর “চিন্তার ধাপ” পড়ে শিখুন।',
      en: 'Read its step-by-step reasoning trace to learn how to solve tough math and algorithm problems yourself.',
    },
    idealForGoals: ['study', 'coding'],
    websiteUrl: 'https://chat.deepseek.com',
  },
  {
    id: 'model-perplexity',
    name: 'Perplexity AI',
    maker: 'Perplexity',
    category: 'chat',
    bestForBadge_bn: 'সোর্স-লিংকসহ লাইভ তথ্য অনুসন্ধান',
    bestForBadge_en: 'Best for Live Web Answers with Citations',
    tagline: {
      bn: 'সার্চ ইঞ্জিন ও AI-এর সমন্বয়—প্রতিটি উত্তরের সাথে আসল ওয়েবসাইটের রেফারেন্স লিংক দেয়।',
      en: 'An AI answer engine that searches the live web and cites verifiable sources for every claim.',
    },
    whyChoose: {
      bn: 'যখন সাম্প্রতিক খবর, যাচাইকৃত পরিসংখ্যান বা অ্যাসাইনমেন্টের জন্য আসল রেফারেন্স লিংকসহ উত্তর দরকার।',
      en: 'Choose when you need up-to-date facts, news, or clickable citations you can verify yourself.',
    },
    strengths: [
      { bn: 'প্রতিটি বাক্যের পাশে সোর্স নম্বর ও লিংক থাকে—তথ্য যাচাই সহজ', en: 'Inline clickable citations make fact-checking effortless' },
      { bn: 'সাম্প্রতিক ঘটনা ও লাইভ ডেটা খুঁজে সংক্ষিপ্ত রিপোর্ট দেয়', en: 'Pulls live, current web information rather than outdated memory' },
      { bn: 'Academic ফোকাস মোডে সরাসরি রিসার্চ পেপার খোঁজা যায়', en: 'Academic focus mode searches peer-reviewed literature directly' },
    ],
    watchOut: {
      bn: 'গল্প লেখা বা দীর্ঘ সৃজনশীল চ্যাটের চেয়ে তথ্য খোঁজা ও গবেষণাতেই এটি বেশি মানানসই।',
      en: 'Built for factual search and synthesis rather than long creative storytelling.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'বাংলায় প্রশ্ন করলে আন্তর্জাতিক সোর্স ঘেঁটে বাংলায় উত্তর দেয়।',
      en: 'Answers Bangla queries clearly while synthesizing global sources.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি ভার্সনেই আনলিমিটেড কুইক সার্চ ও দৈনিক কয়েকটি প্রো সার্চ।',
      en: 'Unlimited quick searches on free tier plus daily Pro searches.',
    },
    studentTip: {
      bn: 'অ্যাসাইনমেন্ট বা রিপোর্টের তথ্য সংগ্রহের আগে গুগলের পাশাপাশি Perplexity দিয়ে সোর্সসহ ওভারভিউ নিন।',
      en: 'Use Perplexity to gather verified sources and structured summaries before writing any report.',
    },
    idealForGoals: ['study', 'research'],
    websiteUrl: 'https://www.perplexity.ai',
  },
  {
    id: 'model-grok',
    name: 'Grok',
    maker: 'xAI',
    category: 'chat',
    bestForBadge_bn: 'রিয়েল-টাইম ট্রেন্ড ও সোশ্যাল বিশ্লেষণ',
    bestForBadge_en: 'Best for Real-Time Trends & Fast Replies',
    tagline: {
      bn: 'লাইভ সোশ্যাল ট্রেন্ড, দ্রুত যুক্তি বিশ্লেষণ এবং সরাসরি স্পষ্টভাষী উত্তরের জন্য পরিচিত।',
      en: 'Fast conversational assistant with real-time social pulse awareness and strong reasoning.',
    },
    whyChoose: {
      bn: 'যখন এই মুহূর্তে বিশ্বে বা টেক জগতে কী ট্রেন্ড করছে তা দ্রুত জানতে চান।',
      en: 'Choose when tracking breaking tech news, live public sentiment, or fast brainstorming.',
    },
    strengths: [
      { bn: 'রিয়েল-টাইম খবর ও সোশ্যাল আলোচনার তাৎক্ষণিক সারসংক্ষেপ', en: 'Live awareness of trending news and public conversations' },
      { bn: 'DeepSearch মোডে দ্রুত একাধিক সোর্স ঘেঁটে রিপোর্ট তৈরি', en: 'DeepSearch synthesizes multi-source findings rapidly' },
      { bn: 'সহজ ও সরাসরি ভাষায় উত্তর দেওয়ার ধরন', en: 'Direct, punchy conversational tone' },
    ],
    watchOut: {
      bn: 'সোশ্যাল পোস্ট থেকে নেওয়া তথ্য অবশ্যই মূল সংবাদমাধ্যম থেকে যাচাই করে নিতে হবে।',
      en: 'Social-sourced trends should always be cross-checked with primary news outlets.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'বাংলা প্রশ্ন বোঝে ও স্পষ্ট উত্তর দেয়।',
      en: 'Solid Bangla understanding and response clarity.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি লিমিটসহ ওয়েব ও X প্ল্যাটফর্মে ব্যবহারযোগ্য।',
      en: 'Free tier available on web/mobile with paid higher limits.',
    },
    studentTip: {
      bn: 'টেকনোলজি বা কারেন্ট অ্যাফেয়ার্সের সাম্প্রতিক ট্রেন্ড বুঝতে সহায়ক হিসেবে ব্যবহার করুন।',
      en: 'Helpful for catching up on current tech releases and industry discussions.',
    },
    idealForGoals: ['everyday'],
    websiteUrl: 'https://grok.com',
  },

  // ===================== IMAGE GENERATION =====================
  {
    id: 'model-midjourney',
    name: 'Midjourney',
    maker: 'Midjourney',
    category: 'image',
    bestForBadge_bn: 'সিনেমাটিক আর্ট ও প্রিমিয়াম ভিজ্যুয়াল',
    bestForBadge_en: 'Best for Artistic & Cinematic Visuals',
    tagline: {
      bn: 'আলো, রং, কম্পোজিশন ও শৈল্পিক সৌন্দর্যে এখনো বিশ্বের সবচেয়ে জনপ্রিয় ইমেজ AI।',
      en: 'The gold standard for lighting, texture, aesthetic mood, and cinematic illustration quality.',
    },
    whyChoose: {
      bn: 'যখন সিনেমার পোস্টার, কনসেপ্ট আর্ট, ইউনিক ইলাস্ট্রেশন বা চোখধাঁধানো ক্রিয়েটিভ ছবি বানাতে চান।',
      en: 'Choose for book covers, concept art, editorial visuals, and richly styled photography.',
    },
    strengths: [
      { bn: 'অল্প প্রম্পটেই দারুণ সিনেমাটিক লাইটিং ও প্রফেশনাল কম্পোজিশন', en: 'Stunning lighting, color grading, and composition out of the box' },
      { bn: 'স্টাইল রেফারেন্স (--sref) দিয়ে পুরো সিরিজের একই লুক রাখা যায়', en: 'Style references keep visual consistency across a whole series' },
      { bn: 'ওয়েব এডিটরে ছবির নির্দিষ্ট অংশ পরিবর্তন (Inpainting) করা সহজ', en: 'Built-in web editor supports targeted region edits' },
    ],
    watchOut: {
      bn: 'সম্পূর্ণ পেইড সাবস্ক্রিপশন (ফ্রি ট্রায়াল নেই) এবং বাংলা টেক্সট ছবির ভেতর সঠিকভাবে লিখতে পারে না।',
      en: 'Paid subscription only (no free tier) and weak at non-English text inside images.',
    },
    banglaSupport: 'basic',
    banglaNote: {
      bn: 'ইংরেজিতে প্রম্পট দিলে সবচেয়ে ভালো ছবি পাওয়া যায়।',
      en: 'Best results require English visual prompts.',
    },
    pricingTier: 'paid',
    pricingNote: {
      bn: 'মাসিক পেইড প্ল্যান থেকে শুরু।',
      en: 'Paid monthly subscription required.',
    },
    studentTip: {
      bn: 'যেকোনো চ্যাট AI দিয়ে বাংলা ভাবনাকে ইংরেজি ভিজ্যুয়াল প্রম্পটে রূপান্তর করে তারপর Midjourney-তে দিন।',
      en: 'Draft your scene concept in Bangla with Gemini/ChatGPT, convert to a concise English prompt, then render.',
    },
    idealForGoals: ['thumbnail', 'art-design'],
    websiteUrl: 'https://www.midjourney.com',
  },
  {
    id: 'model-imagen',
    name: 'Google Imagen / Nano Banana',
    maker: 'Google DeepMind',
    category: 'image',
    bestForBadge_bn: 'বাস্তবসম্মত ফটো ও স্মার্ট ইমেজ এডিটিং',
    bestForBadge_en: 'Best for Photorealism & Conversational Edits',
    tagline: {
      bn: 'অত্যন্ত বাস্তবসম্মত ফটোগ্রাফি, নিখুঁত আলো-ছায়া এবং কথা বলেই ছবি এডিট করার সুবিধা।',
      en: 'Ultra-realistic photography, clean lighting, and fast conversational image editing inside Gemini.',
    },
    whyChoose: {
      bn: 'যখন আসল ক্যামেরায় তোলা ছবির মতো প্রোডাক্ট ফটো, পোর্ট্রেট বা বিদ্যমান ছবিতে দ্রুত পরিবর্তন চান।',
      en: 'Choose for lifelike product photography, realistic scenes, and natural chat-based photo edits.',
    },
    strengths: [
      { bn: 'মানুষ, প্রকৃতি ও প্রোডাক্ট ফটোগ্রাফিতে অত্যন্ত ন্যাচারাল টেক্সচার', en: 'Natural skin textures, lighting, and realistic product details' },
      { bn: 'চ্যাট করেই ছবির ব্যাকগ্রাউন্ড, রং বা বস্তু বদলে ফেলা যায়', en: 'Edit existing images naturally with plain-language instructions' },
      { bn: 'ইংরেজি পোস্টার টেক্সট ও প্রম্পট অনুসরণে দারুণ নির্ভুল', en: 'Strong prompt adherence and crisp English typography' },
    ],
    watchOut: {
      bn: 'নির্দিষ্ট শিল্প-স্টাইল চাইলে স্টাইল ও ক্যামেরা অ্যাঙ্গেল স্পষ্ট উল্লেখ করতে হয়।',
      en: 'Specify lens style and artistic direction explicitly for non-photographic styles.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলায় নির্দেশনা দিয়েই ছবি তৈরি ও এডিট করা যায়।',
      en: 'Understands Bangla image descriptions directly inside Gemini.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'Gemini ও ImageFX-এ ফ্রি ব্যবহারের সুযোগ রয়েছে।',
      en: 'Free tier available via Gemini and Google labs tools.',
    },
    studentTip: {
      bn: 'প্রেজেন্টেশন বা ব্লগের জন্য কপিরাইট-মুক্ত বাস্তবসম্মত ছবি বানাতে দারুণ সহজ।',
      en: 'Great for generating clean, copyright-safe illustrations and realistic photos for slides.',
    },
    idealForGoals: ['thumbnail', 'art-design'],
    websiteUrl: 'https://gemini.google.com',
  },
  {
    id: 'model-gpt-image',
    name: 'ChatGPT Image (GPT Image)',
    maker: 'OpenAI',
    category: 'image',
    bestForBadge_bn: 'ইনফোগ্রাফিক, কমিক ও নির্দেশনা মানায় সেরা',
    bestForBadge_en: 'Best for Infographics, Comics & Exact Instructions',
    tagline: {
      bn: 'জটিল নির্দেশনা নিখুঁতভাবে মেনে চলা, চার্ট/ইনফোগ্রাফিক ও ছবির ভেতর স্পষ্ট টেক্সট লেখায় অসাধারণ।',
      en: 'Excels at following complex multi-element layouts, educational diagrams, comics, and crisp in-image text.',
    },
    whyChoose: {
      bn: 'যখন ডায়াগ্রাম, বিজ্ঞাপনের ব্যানার, শিক্ষামূলক ইনফোগ্রাফিক বা চরিত্র ঠিক রেখে একাধিক দৃশ্য চান।',
      en: 'Choose for educational infographics, ad mockups, consistent story panels, and accurate labels.',
    },
    strengths: [
      { bn: 'ছবির ভেতর ইংরেজি হেডলাইন ও লেবেল প্রায় নির্ভুলভাবে লেখে', en: 'Renders accurate multi-line English text and labels inside images' },
      { bn: 'জটিল লেআউট ও বহু বস্তু একসাথে সাজাতে খুবই দক্ষ', en: 'Follows intricate spatial instructions reliably' },
      { bn: 'স্টুডিও পোস্টার, মকআপ ও শিক্ষামূলক চার্ট তৈরিতে চমৎকার', en: 'Ideal for mockups, posters, and textbook-style diagrams' },
    ],
    watchOut: {
      bn: 'ছবি তৈরি হতে কিছুটা বেশি সময় (১৫–৪০ সেকেন্ড) নিতে পারে; ফ্রি অ্যাকাউন্টে দৈনিক সীমা আছে।',
      en: 'Slightly slower generation time and daily caps on free accounts.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'বাংলা প্রম্পট ভালো বোঝে; তবে ছবির ভেতর টেক্সট ইংরেজিতে নিখুঁত হয়।',
      en: 'Understands Bangla prompts well; in-image typography is sharpest in English.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ChatGPT ফ্রি ভার্সনে সীমিত ও প্লাসে বাড়তি ছবি তৈরি।',
      en: 'Included in ChatGPT free (limited) and Plus plans.',
    },
    studentTip: {
      bn: 'বিজ্ঞান বা ভূগোলের জটিল প্রক্রিয়া সহজ ইনফোগ্রাফিক হিসেবে ভিজ্যুয়ালাইজ করতে চেষ্টা করুন।',
      en: 'Turn complex science or history processes into clean visual study infographics.',
    },
    idealForGoals: ['thumbnail', 'art-design', 'slides'],
    websiteUrl: 'https://chatgpt.com',
  },
  {
    id: 'model-ideogram',
    name: 'Ideogram',
    maker: 'Ideogram AI',
    category: 'image',
    bestForBadge_bn: 'পোস্টার, লোগো ও টাইপোগ্রাফি সেরা',
    bestForBadge_en: 'Best for Posters, Logos & Typography',
    tagline: {
      bn: 'টি-শার্ট ডিজাইন, ইউটিউব থাম্বনেইল, লোগো কনসেপ্ট ও টাইপোগ্রাফি পোস্টারের জন্য বিশেষভাবে তৈরি।',
      en: 'Purpose-built for clean typography, graphic posters, YouTube thumbnails, and logo concepts.',
    },
    whyChoose: {
      bn: 'যখন ছবির ভেতরে স্টাইলিশ বড় লেখা (যেমন পোস্টার টাইটেল, ব্যানার, টি-শার্ট বা লোগো) নিখুঁতভাবে দরকার।',
      en: 'Choose whenever bold graphic design, posters, merch art, or logo lettering is your priority.',
    },
    strengths: [
      { bn: 'টাইপোগ্রাফি ও ফন্ট স্টাইলিংয়ে অন্যতম নির্ভুল ইমেজ মডেল', en: 'Consistently accurate stylized lettering and layout balance' },
      { bn: 'Magic Prompt ফিচার ছোট আইডিয়াকে প্রফেশনাল প্রম্পটে সাজিয়ে দেয়', en: 'Magic Prompt automatically expands brief ideas into detailed prompts' },
      { bn: 'কালার প্যালেট নির্দিষ্ট করে দেওয়া যায়', en: 'Supports exact brand color palette controls' },
    ],
    watchOut: {
      bn: 'হাইপার-রিয়েলিস্টিক সিনেম্যাটিক দৃশ্যে Midjourney বা Imagen কিছুটা এগিয়ে।',
      en: 'Midjourney or Imagen can edge it out on ultra-cinematic raw photography.',
    },
    banglaSupport: 'basic',
    banglaNote: {
      bn: 'ইংরেজি প্রম্পট ও ইংরেজি টাইপোগ্রাফিতে সর্বোচ্চ মান দেয়।',
      en: 'Optimized for English prompts and English typography.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রিতে সাপ্তাহিক ক্রেডিট পাওয়া যায়।',
      en: 'Offers free weekly generation credits.',
    },
    studentTip: {
      bn: 'ক্লাব ইভেন্ট পোস্টার, কুইজ ব্যানার বা ইউটিউব চ্যানেলের লোগো কনসেপ্ট বানাতে চমৎকার।',
      en: 'Ideal for campus event posters, club logos, and crisp video thumbnails.',
    },
    idealForGoals: ['thumbnail', 'art-design'],
    websiteUrl: 'https://ideogram.ai',
  },
  {
    id: 'model-flux',
    name: 'FLUX',
    maker: 'Black Forest Labs',
    category: 'image',
    bestForBadge_bn: 'ওপেন-সোর্স ও দ্রুত ফটোরিয়ালিজম',
    bestForBadge_en: 'Best Open-Weight Realism & Control',
    tagline: {
      bn: 'দ্রুতগতির ওপেন-ওয়েট মডেল—নিখুঁত হাত-আঙুল, শার্প ফটো এবং কাস্টম ট্রেইনিং (LoRA)-এর জন্য জনপ্রিয়।',
      en: 'Fast open-weight image engine known for accurate anatomy, crisp realism, and custom fine-tuning.',
    },
    whyChoose: {
      bn: 'যখন দ্রুত হাই-কোয়ালিটি ছবি, কাস্টম ক্যারেক্টার কনসিস্টেন্সি বা ওপেন-সোর্স কন্ট্রোল চান।',
      en: 'Choose for ultra-fast photo rendering, character LoRAs, and developer/creator flexibility.',
    },
    strengths: [
      { bn: 'হাত, মুখ ও শারীরিক গঠনে খুব কম ভুল করে', en: 'Accurate hands, faces, and realistic lighting physics' },
      { bn: 'Freepik, Leonardo, Poe সহ বহু প্ল্যাটফর্মে সহজেই ব্যবহারযোগ্য', en: 'Widely accessible across web studios and local setups' },
      { bn: 'কাস্টম ব্র্যান্ড বা চরিত্রের স্টাইলে ফাইন-টিউন করা যায়', en: 'Supports custom fine-tuning for consistent characters' },
    ],
    watchOut: {
      bn: 'সরাসরি নিজের পিসিতে চালাতে শক্তিশালী GPU লাগে; তবে ওয়েব প্ল্যাটফর্মে সহজেই চালানো যায়।',
      en: 'Running locally needs a strong GPU, though hosted web apps run it effortlessly.',
    },
    banglaSupport: 'basic',
    banglaNote: {
      bn: 'ইংরেজি বর্ণনায় সবচেয়ে ভালো কাজ করে।',
      en: 'Works best with detailed English prompts.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ওপেন-ওয়েট ভার্সন বিভিন্ন সাইটে ফ্রি লিমিটসহ পাওয়া যায়।',
      en: 'Open-weight models available with free tiers on many web studios.',
    },
    studentTip: {
      bn: 'নিজের প্রজেক্ট বা পোর্টফোলিওর জন্য বাস্তবসম্মত মকআপ ও স্টক ছবির বিকল্প হিসেবে ব্যবহার করুন।',
      en: 'Use hosted FLUX studios to generate crisp portfolio visuals and custom stock imagery.',
    },
    idealForGoals: ['thumbnail', 'art-design'],
    websiteUrl: 'https://bfl.ai',
  },

  // ===================== VIDEO GENERATION =====================
  {
    id: 'model-veo',
    name: 'Google Veo',
    maker: 'Google DeepMind',
    category: 'video',
    bestForBadge_bn: 'সিনেমাটিক কোয়ালিটি ও সাউন্ডসহ ভিডিও',
    bestForBadge_en: 'Best for Cinematic Video with Native Audio',
    tagline: {
      bn: 'উচ্চ রেজোলিউশনের সিনেমাটিক দৃশ্য, বাস্তব ফিজিক্স এবং দৃশ্যের সাথে মানানসই অডিও তৈরিতে অগ্রগামী।',
      en: 'Cinematic high-definition video generation with realistic physics, camera motion, and synchronized audio.',
    },
    whyChoose: {
      bn: 'যখন বিজ্ঞাপনের শট, ডকুমেন্টারি বি-রোল বা বাস্তব ক্যামেরা মুভমেন্টসহ সিনেমাটিক ক্লিপ বানাতে চান।',
      en: 'Choose for film-grade B-roll, realistic lighting/physics, and clips with native sound effects.',
    },
    strengths: [
      { bn: 'ক্যামেরার প্যান, জুম ও ড্রোন শটের মতো সিনেম্যাটিক নির্দেশনা বোঝে', en: 'Understands cinematic cinematography cues (pan, dolly, drone)' },
      { bn: 'দৃশ্যের সাথে মানানসই সাউন্ড এফেক্ট ও অডিও যুক্ত করতে পারে', en: 'Supports synchronized ambient audio and dialogue' },
      { bn: 'টেক্সট-টু-ভিডিও এবং ছবি-টু-ভিডিও দুটোতেই উচ্চ মান', en: 'High fidelity in both text-to-video and image-to-video' },
    ],
    watchOut: {
      bn: 'দীর্ঘ মুভি এক ক্লিকে নয়—ছোট ৫–৮ সেকেন্ডের দৃশ্য বানিয়ে এডিটরে জোড়া লাগাতে হয়।',
      en: 'Best used clip-by-clip (5–8s shots) assembled in a video editor.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'দৃশ্যের বর্ণনা ইংরেজিতে দিলে ক্যামেরা ও আলো আরও নিখুঁত হয়।',
      en: 'English cinematography prompts yield the tightest control.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'Google Flow / Gemini প্ল্যান ও AI Studio-র মাধ্যমে ব্যবহারযোগ্য।',
      en: 'Accessible through Google Flow, Gemini plans, and Vertex/API.',
    },
    studentTip: {
      bn: 'ইতিহাস বা বিজ্ঞানের এক্সপ্লেইনার ভিডিওর জন্য ছোট ছোট ভিজ্যুয়াল বি-রোল ক্লিপ তৈরি করুন।',
      en: 'Generate short atmospheric B-roll clips to elevate documentary or science explainer videos.',
    },
    idealForGoals: ['video-making'],
    websiteUrl: 'https://deepmind.google/models/veo/',
  },
  {
    id: 'model-runway',
    name: 'Runway',
    maker: 'RunwayML',
    category: 'video',
    bestForBadge_bn: 'ক্রিয়েটিভ কন্ট্রোল ও ভিডিও এডিটিং',
    bestForBadge_en: 'Best for Director Controls & VFX Editing',
    tagline: {
      bn: 'ক্যামেরা কন্ট্রোল, ক্যারেক্টার কনসিস্টেন্সি এবং ব্যাকগ্রাউন্ড রিমুভালসহ পূর্ণাঙ্গ AI ভিডিও স্টুডিও।',
      en: 'A full AI filmmaking suite offering camera motion brushes, consistent characters, and VFX cleanup.',
    },
    whyChoose: {
      bn: 'যখন ভিডিওর কোন অংশ নড়বে, ক্যামেরা কোনদিকে ঘুরবে এবং একই চরিত্র ধরে রাখতে পূর্ণ নিয়ন্ত্রণ চান।',
      en: 'Choose when you want fine-grained filmmaking control over motion, camera paths, and style.',
    },
    strengths: [
      { bn: 'ইমেজ-টু-ভিডিও ও ক্যামেরা মুভমেন্ট কন্ট্রোল খুবই নির্ভরযোগ্য', en: 'Precise image-to-video and directional camera controls' },
      { bn: 'ইনপেইন্টিং, গ্রিন-স্ক্রিন ছাড়াই ব্যাকগ্রাউন্ড রিমুভ ও কালার গ্রেডিং', en: 'Includes rotoscoping, object removal, and VFX tools' },
      { bn: 'শর্ট ফিল্ম ও মিউজিক ভিডিও ক্রিয়েটরদের প্রথম পছন্দ', en: 'Trusted by indie filmmakers and commercial editors' },
    ],
    watchOut: {
      bn: 'ফ্রি ক্রেডিট সীমিত; বেশি রেজোলিউশন ও ওয়াটারমার্ক ছাড়া এক্সপোর্টে পেইড প্ল্যান লাগে।',
      en: 'Free credits run out quickly; watermark-free HD exports require a plan.',
    },
    banglaSupport: 'basic',
    banglaNote: {
      bn: 'ইংরেজি প্রম্পটে সবচেয়ে ভালো রেসপন্স করে।',
      en: 'Works best with concise English motion prompts.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'শুরু করার জন্য ফ্রি ক্রেডিট রয়েছে।',
      en: 'Free starter credits with paid creator tiers.',
    },
    studentTip: {
      bn: 'প্রথমে Imagen বা Midjourney দিয়ে নিখুঁত একটি স্থির ছবি বানান, তারপর Runway দিয়ে তাতে প্রাণ দিন!',
      en: 'Pro workflow: generate your exact keyframe image first, then animate it cleanly in Runway.',
    },
    idealForGoals: ['video-making'],
    websiteUrl: 'https://runwayml.com',
  },
  {
    id: 'model-kling',
    name: 'Kling AI',
    maker: 'Kuaishou',
    category: 'video',
    bestForBadge_bn: 'স্মুথ মোশন ও ফ্রি ডেইলি ক্রেডিট',
    bestForBadge_en: 'Best Smooth Human Motion & Free Credits',
    tagline: {
      bn: 'বাস্তবসম্মত মানুষের নড়াচড়া, অভিব্যক্তি এবং ইমেজ-টু-ভিডিও অ্যানিমেশনে দ্রুত জনপ্রিয় মডেল।',
      en: 'Widely loved for fluid human movement, expressive motion, and generous image-to-video fidelity.',
    },
    whyChoose: {
      bn: 'যখন ফ্রিতে নিয়মিত প্র্যাকটিস করতে এবং প্রোডাক্ট বা চরিত্রের স্মুথ মুভমেন্ট তৈরি করতে চান।',
      en: 'Choose for smooth natural movement, product showcases, and accessible free testing.',
    },
    strengths: [
      { bn: 'মানুষের হাঁটা, অভিব্যক্তি ও পোশাকের ফিজিক্স বেশ স্বাভাবিক', en: 'Fluid body physics, cloth motion, and facial expressions' },
      { bn: 'Start & End Frame দিয়ে একটি ছবি থেকে আরেকটি ছবিতে মসৃণ ট্রানজিশন', en: 'Start-to-end keyframe transitions give tight scene control' },
      { bn: 'ফ্রি ব্যবহারকারীদের জন্য শেখার উপযোগী ক্রেডিট সিস্টেম', en: 'Accessible free credits let learners experiment easily' },
    ],
    watchOut: {
      bn: 'ফ্রি কিউতে রেন্ডারিংয়ে অপেক্ষার সময় কিছুটা বেশি লাগতে পারে।',
      en: 'Free rendering queue can be slower during busy hours.',
    },
    banglaSupport: 'basic',
    banglaNote: {
      bn: 'ইংরেজিতে সংক্ষিপ্ত অ্যাকশন বর্ণনা দিন।',
      en: 'Use short, clear English action prompts.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি ক্রেডিট ও সাশ্রয়ী পেইড প্ল্যান।',
      en: 'Free tier credits plus affordable creator plans.',
    },
    studentTip: {
      bn: 'বিজ্ঞাপনের প্রোডাক্ট শট বা রিলস-এর জন্য স্থির ছবিকে ৫ সেকেন্ডের জীবন্ত ক্লিপে বদলে ফেলুন।',
      en: 'Animate static product shots into lively 5-second clips for Reels or ad mockups.',
    },
    idealForGoals: ['video-making'],
    websiteUrl: 'https://klingai.com',
  },
  {
    id: 'model-heygen',
    name: 'HeyGen',
    maker: 'HeyGen',
    category: 'video',
    bestForBadge_bn: 'AI উপস্থাপক (Avatar) ও লিপ-সিংক ডাবিং',
    bestForBadge_en: 'Best for AI Presenters & Video Translation',
    tagline: {
      bn: 'ক্যামেরার সামনে না দাঁড়িয়েই প্রফেশনাল উপস্থাপক ভিডিও এবং যেকোনো ভিডিও অন্য ভাষায় ডাবিং।',
      en: 'Create studio-grade talking-head presenter videos from text and dub videos with matching lip-sync.',
    },
    whyChoose: {
      bn: 'যখন এডুকেশনাল কোর্স, নিউজ এক্সপ্লেইনার বা বহুভাষায় মার্কেটিং ভিডিও বানাতে চান।',
      en: 'Choose for educational lessons, explainer channels, and multilingual video localization.',
    },
    strengths: [
      { bn: 'অত্যন্ত নিখুঁত ঠোঁটের নড়াচড়া (Lip-sync) ও স্বাভাবিক অঙ্গভঙ্গি', en: 'Highly realistic lip-sync and presenter gestures' },
      { bn: 'বাংলা থেকে ইংরেজি বা ইংরেজি থেকে বাংলায় ভিডিও অনুবাদ ও ডাবিং', en: 'Translate and dub videos across dozens of languages' },
      { bn: 'কেবল স্ক্রিপ্ট পেস্ট করলেই স্টুডিও মানের প্রেজেন্টার ভিডিও তৈরি', en: 'Turn written lesson scripts into polished presenter videos' },
    ],
    watchOut: {
      bn: 'অন্যের অনুমতি ছাড়া কারও মুখ বা কণ্ঠ ক্লোন করা সম্পূর্ণ অনৈতিক ও নিষিদ্ধ।',
      en: 'Always use your own likeness or licensed stock avatars—never clone others without consent.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'বাংলা ভয়েস ও অনুবাদ সাপোর্ট ক্রমাগত উন্নত হচ্ছে।',
      en: 'Supports Bangla voiceovers and multilingual translation.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি ট্রায়ালে কয়েকটি টেস্ট ভিডিও তৈরি করা যায়।',
      en: 'Free trial clips available; paid plans for full production.',
    },
    studentTip: {
      bn: 'অনলাইন টিউটোরিয়াল বা প্রজেক্ট প্রেজেন্টেশন ডেমো বানাতে স্ক্রিপ্ট থেকে দ্রুত প্রেজেন্টার ক্লিপ তৈরি করুন।',
      en: 'Great for narrating course intros or translating educational tutorials into English.',
    },
    idealForGoals: ['video-making'],
    websiteUrl: 'https://www.heygen.com',
  },

  // ===================== CODING & APPS =====================
  {
    id: 'model-cursor',
    name: 'Cursor',
    maker: 'Anysphere',
    category: 'coding',
    bestForBadge_bn: 'প্রফেশনাল কোডিং ও পুরো প্রজেক্ট এডিটিং',
    bestForBadge_en: 'Best AI Code Editor for Full Repositories',
    tagline: {
      bn: 'VS Code-ভিত্তিক আধুনিক AI কোড এডিটর—পুরো প্রজেক্ট বুঝে একসাথে বহু ফাইল তৈরি ও ঠিক করতে পারে।',
      en: 'AI-native code editor that understands your entire repository and edits multiple files seamlessly.',
    },
    whyChoose: {
      bn: 'যখন নিজের কম্পিউটারে বাস্তব ওয়েবসাইট, অ্যাপ বা সফটওয়্যার প্রজেক্ট দ্রুত কোড ও ডিবাগ করতে চান।',
      en: 'Choose when building real software projects locally with inline tab-completion and agent edits.',
    },
    strengths: [
      { bn: 'পুরো প্রজেক্টের ফাইল কাঠামো বুঝে সঠিক জায়গায় কোড আপডেট করে', en: 'Indexes your entire codebase for context-aware multi-file edits' },
      { bn: 'ইরর মেসেজ পেস্ট করলেই কারণ বুঝে সমাধান করে দেয়', en: 'Diagnoses and fixes build/runtime errors in seconds' },
      { bn: 'ভেতরে Claude, Gemini ও GPT—পছন্দের মডেল বেছে নেওয়া যায়', en: 'Lets you switch between Claude, Gemini, and OpenAI models' },
    ],
    watchOut: {
      bn: 'AI-এর লেখা কোড না বুঝেই গ্রহণ করলে বাগ ঢুকতে পারে—প্রতিটি পরিবর্তন পড়ে শেখা জরুরি।',
      en: 'Review diffs carefully rather than blindly accepting code so you learn and avoid bugs.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'চ্যাট বক্সে বাংলায় নির্দেশনা দিয়েও কোড লিখিয়ে নেওয়া যায়।',
      en: 'Accepts Bangla instructions in chat while writing clean code.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'শিক্ষার্থীদের জন্য ফ্রি হবি টিয়ার রয়েছে।',
      en: 'Free Hobby plan available; Pro tier for heavy daily coding.',
    },
    studentTip: {
      bn: 'যেকোনো কোড সিলেক্ট করে “এটা লাইন বাই লাইন সহজ বাংলায় বুঝিয়ে দাও” বললে প্রোগ্রামিং শেখা দ্বিগুণ সহজ হয়।',
      en: 'Highlight unfamiliar code and ask Cursor to explain it line by line in simple Bangla.',
    },
    idealForGoals: ['coding'],
    websiteUrl: 'https://www.cursor.com',
  },
  {
    id: 'model-aistudio',
    name: 'Google AI Studio',
    maker: 'Google',
    category: 'coding',
    bestForBadge_bn: 'প্রম্পট থেকেই পূর্ণাঙ্গ ওয়েব অ্যাপ তৈরি',
    bestForBadge_en: 'Best for Building Live Web Apps from Prompts',
    tagline: {
      bn: 'কোনো জটিল সেটআপ ছাড়াই ব্রাউজারে সরাসরি প্রম্পট লিখে ইন্টার‌্যাকটিভ ওয়েব অ্যাপ বানানো ও পরীক্ষা।',
      en: 'Build, preview, and iterate complete interactive web applications and Gemini-powered tools right in the browser.',
    },
    whyChoose: {
      bn: 'যখন কোডিং শুরু না করেই নিজের আইডিয়াকে সরাসরি জীবন্ত ওয়েবসাইট বা টুলে রূপ দিতে চান।',
      en: 'Choose to turn an idea into a live interactive web app with zero local environment setup.',
    },
    strengths: [
      { bn: 'ব্রাউজারেই সরাসরি অ্যাপ তৈরি, লাইভ প্রিভিউ ও পরিবর্তন করা যায়', en: 'Instant browser-based app creation and live preview' },
      { bn: 'Gemini API দিয়ে AI চ্যাটবট, ইমেজ ও স্মার্ট ফিচার যুক্ত করা সহজ', en: 'Built-in support for Gemini models and multimodal features' },
      { bn: 'শিক্ষার্থী ও নির্মাতাদের জন্য অত্যন্ত সহজ প্রবেশপথ', en: 'Beginner-friendly gateway for students and creators' },
    ],
    watchOut: {
      bn: 'বড় অ্যাপে ধাপে ধাপে স্পষ্ট ফিচার তালিকা দিলে সবচেয়ে গোছানো ফল পাওয়া যায়।',
      en: 'Break complex apps into clear feature requirements for cleanest architecture.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলায় নির্দেশনা দিয়েও পূর্ণাঙ্গ বাংলা-ইংরেজি ওয়েব অ্যাপ তৈরি করা যায়।',
      en: 'Builds full bilingual Bangla/English apps directly from Bangla prompts.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'শুরু করার জন্য চমৎকার ফ্রি টিয়ার রয়েছে।',
      en: 'Generous free tier for building and prototyping.',
    },
    studentTip: {
      bn: 'স্কুল-কলেজের সায়েন্স প্রজেক্ট, কুইজ অ্যাপ বা পার্সোনাল পোর্টফোলিও মিনিটেই তৈরি করে দেখান।',
      en: 'Build interactive science projects, study trackers, or personal portfolios in minutes.',
    },
    idealForGoals: ['coding', 'slides'],
    websiteUrl: 'https://aistudio.google.com',
  },
  {
    id: 'model-copilot',
    name: 'GitHub Copilot',
    maker: 'GitHub / Microsoft',
    category: 'coding',
    bestForBadge_bn: 'শিক্ষার্থীদের জন্য ফ্রি IDE অটোকমপ্লিট',
    bestForBadge_en: 'Best Free Student Pack IDE Assistant',
    tagline: {
      bn: 'VS Code ও JetBrains-এ সরাসরি লাইভ কোড সাজেশন, টেস্ট লেখা এবং গিটহাব প্রজেক্টে সহায়তা।',
      en: 'Seamless inline code completion, chat, and PR help directly inside VS Code and GitHub.',
    },
    whyChoose: {
      bn: 'যখন আপনি শিক্ষার্থী (GitHub Student Pack-এ ফ্রি!) এবং VS Code-এ নিয়মিত প্রোগ্রামিং শেখেন।',
      en: 'Choose if you are a verified student (free via GitHub Education) coding daily in VS Code.',
    },
    strengths: [
      { bn: 'ভেরিফায়েড শিক্ষার্থীদের জন্য GitHub Education-এ সম্পূর্ণ ফ্রি', en: 'Free Pro access for verified students via GitHub Education' },
      { bn: 'টাইপ করার সাথে সাথেই নিখুঁত কোড সাজেশন ও ডকুমেন্টেশন দেয়', en: 'Fast inline autocomplete and unit test generation' },
      { bn: 'VS Code, JetBrains ও GitHub ওয়েবের সাথে গভীর সংযুক্তি', en: 'Native integration across VS Code, JetBrains, and GitHub' },
    ],
    watchOut: {
      bn: 'নতুন শিক্ষার্থী হিসেবে আগে নিজে কোড লেখার চেষ্টা করুন, তারপর Copilot দিয়ে যাচাই করুন।',
      en: 'Try writing core logic yourself first so you build real programming fundamentals.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'চ্যাট প্যানেলে বাংলা প্রশ্ন করে কোডের ব্যাখ্যা পাওয়া যায়।',
      en: 'Explains code clearly in Bangla via Copilot Chat.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি টিয়ার আছে এবং শিক্ষার্থীদের জন্য প্রো ফ্রি।',
      en: 'Free tier for everyone; free Pro for verified students.',
    },
    studentTip: {
      bn: 'ইউনিভার্সিটি বা কলেজের ইমেইল দিয়ে GitHub Student Developer Pack আবেদন করে ফ্রিতে ব্যবহার করুন।',
      en: 'Apply for GitHub Student Developer Pack with your student ID to unlock Pro free.',
    },
    idealForGoals: ['coding'],
    websiteUrl: 'https://github.com/features/copilot',
  },

  // ===================== AUDIO, VOICE & MUSIC =====================
  {
    id: 'model-elevenlabs',
    name: 'ElevenLabs',
    maker: 'ElevenLabs',
    category: 'audio',
    bestForBadge_bn: 'সবচেয়ে বাস্তবসম্মত AI ভয়েস ও ডাবিং',
    bestForBadge_en: 'Best Lifelike Voiceover & Dubbing',
    tagline: {
      bn: 'আবেগ, উচ্চারণ ও বিরতিসহ মানুষের মতোই স্বাভাবিক ভয়েসওভার, সাউন্ড এফেক্ট এবং বহুভাষিক ডাবিং।',
      en: 'Industry-leading natural speech synthesis, expressive narration, sound effects, and multilingual dubbing.',
    },
    whyChoose: {
      bn: 'যখন ইউটিউব ভিডিও, অডিওবুক, ডকুমেন্টারি বা বিজ্ঞাপনের জন্য প্রাণবন্ত কণ্ঠস্বর দরকার।',
      en: 'Choose for YouTube narration, audiobooks, podcasts, and crisp custom sound effects.',
    },
    strengths: [
      { bn: 'রোবোটিক শোনায় না—স্বাভাবিক শ্বাস ও আবেগসহ কথা বলে', en: 'Natural pacing, breathing, and emotional expression' },
      { bn: 'টেক্সট লিখেই কাস্টম সাউন্ড এফেক্ট (বৃষ্টি, গাড়ি, ক্লিক) তৈরি করা যায়', en: 'Text-to-Sound-Effects creates custom Foley audio' },
      { bn: 'অন্য ভাষার ভিডিও মূল কণ্ঠের ধরন রেখেই ডাবিং করতে পারে', en: 'Dubbing preserves speaker tone across languages' },
    ],
    watchOut: {
      bn: 'বাংলা উচ্চারণে যুক্তবর্ণ ও বিরামচিহ্ন (দাঁড়ি, কমা) যত্ন করে লিখলে ফল অনেক ভালো হয়।',
      en: 'Careful punctuation improves Bangla cadence; free monthly character quota is modest.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'মাল্টিলিঙ্গুয়াল মডেলে বাংলা ভয়েসওভার তৈরি করা যায়।',
      en: 'Multilingual models support clear Bangla narration.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'প্রতি মাসে ফ্রি ১০,০০০ ক্যারেক্টার পর্যন্ত ব্যবহারযোগ্য।',
      en: 'Free monthly character tier for testing and short projects.',
    },
    studentTip: {
      bn: 'ফেসলেস এডুকেশনাল ইউটিউব ভিডিও বা স্টোরিটেলিং অডিও বানাতে দারুণ উপযোগী।',
      en: 'Ideal for faceless educational explainers and audio summaries.',
    },
    idealForGoals: ['video-making', 'audio-music'],
    websiteUrl: 'https://elevenlabs.io',
  },
  {
    id: 'model-suno',
    name: 'Suno AI',
    maker: 'Suno',
    category: 'audio',
    bestForBadge_bn: 'লিরিক্স থেকে সম্পূর্ণ গান ও ব্যাকগ্রাউন্ড মিউজিক',
    bestForBadge_en: 'Best for Full Songs & Custom Background Scores',
    tagline: {
      bn: 'কেবল গানের কথা বা মুড লিখে দিলেই ভোকাল, গিটার, বিটসহ পূর্ণাঙ্গ স্টুডিও মানের মিউজিক তৈরি।',
      en: 'Generate complete studio-quality songs with vocals or clean instrumental tracks from a text prompt.',
    },
    whyChoose: {
      bn: 'যখন ভিডিওর জন্য কপিরাইট-ঝামেলামুক্ত ব্যাকগ্রাউন্ড মিউজিক, জিঙ্গেল বা নিজের লিরিক্সে গান বানাতে চান।',
      en: 'Choose for custom instrumental background music, podcast intros, or bringing your lyrics to life.',
    },
    strengths: [
      { bn: 'ইনস্ট্রুমেন্টাল (ভোকাল ছাড়া) ব্যাকগ্রাউন্ড মিউজিক ভিডিওর জন্য চমৎকার', en: 'Instrumental toggle creates clean background scores for videos' },
      { bn: 'বাংলা লিরিক্স দিলেও সুর ও কণ্ঠ বসিয়ে গান গাইতে পারে!', en: 'Can even sing original Bangla lyrics with matching melodies' },
      { bn: 'প্রতিদিন ফ্রি ক্রেডিট দেওয়ায় শেখা ও পরীক্ষা করা সহজ', en: 'Daily free credits make experimenting effortless' },
    ],
    watchOut: {
      bn: 'ফ্রি ভার্সনে তৈরি মিউজিক বাণিজ্যিক (YouTube মনিটাইজড) কাজে ব্যবহারে লাইসেন্স শর্ত দেখে নিন।',
      en: 'Check commercial rights—monetized commercial use typically requires a paid plan.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'নিজের লেখা বাংলা কবিতা বা গানের কথায় চমৎকার সুর দিতে পারে।',
      en: 'Handles Bangla lyrics surprisingly well in custom mode.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'প্রতিদিন ফ্রি ৫০ ক্রেডিট (প্রায় ১০টি গান)।',
      en: 'Daily free credits included; Pro adds commercial ownership.',
    },
    studentTip: {
      bn: '“Calm lo-fi study beat, instrumental, soft piano” লিখে পড়াশোনার বা ভিডিওর মিউজিক বানান।',
      en: 'Create custom instrumental lo-fi or ambient scores for study sessions and presentations.',
    },
    idealForGoals: ['video-making', 'audio-music'],
    websiteUrl: 'https://suno.com',
  },

  // ===================== RESEARCH & STUDY =====================
  {
    id: 'model-notebooklm',
    name: 'Google NotebookLM',
    maker: 'Google',
    category: 'research',
    bestForBadge_bn: 'শিক্ষার্থীদের সেরা পড়াশোনা ও নোটস সহকারী',
    bestForBadge_en: 'Best Study Companion for Your Own Notes & PDFs',
    tagline: {
      bn: 'আপনার PDF, বই, স্লাইড ও ইউটিউব লিংক আপলোড করুন—কেবল সেগুলো থেকেই নির্ভুল নোটস, কুইজ ও অডিও পডকাস্ট বানাবে।',
      en: 'Upload your textbooks, PDFs, slides, and YouTube links—get grounded Q&A, study guides, mind maps, and audio podcasts.',
    },
    whyChoose: {
      bn: 'যখন চান AI বাইরে থেকে ভুল তথ্য না বানিয়ে শুধু আপনার বই বা ক্লাস লেকচার থেকেই উত্তর দিক।',
      en: 'Choose for exam prep and research where zero-hallucination citations to your exact sources matter.',
    },
    strengths: [
      { bn: 'আপনার দেওয়া সোর্স থেকেই উত্তর দেয়—হ্যালুসিনেশন প্রায় শূন্য', en: 'Strictly grounded in your uploaded sources with exact citations' },
      { bn: 'Audio Overview: পুরো অধ্যায়কে দুইজনের প্রাণবন্ত বাংলা/ইংরেজি আলোচনায় রূপ দেয়', en: 'Audio Overview turns dry chapters into engaging two-host podcasts' },
      { bn: 'স্বয়ংক্রিয় মাইন্ডম্যাপ, স্টাডি গাইড, FAQ ও প্র্যাকটিস প্রশ্ন তৈরি করে', en: 'One-click mind maps, study guides, timelines, and FAQs' },
    ],
    watchOut: {
      bn: 'আপনি যে ফাইলগুলো আপলোড করবেন শুধু তার মধ্যেই সীমাবদ্ধ থাকে—খোলা ওয়েব সার্চের জন্য নয়।',
      en: 'Focuses strictly on your uploaded sources rather than broad open-web browsing.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলা PDF, বাংলা প্রশ্নোত্তর ও বাংলা Audio Overview—সবকিছুতেই চমৎকার!',
      en: 'Excellent with Bangla PDFs, study notes, and Bangla audio discussions.',
    },
    pricingTier: 'free',
    pricingNote: {
      bn: 'শিক্ষার্থীদের জন্য বিনামূল্যে বিশাল সুবিধা রয়েছে।',
      en: 'Free to use with generous notebook and source limits.',
    },
    studentTip: {
      bn: 'পরীক্ষার আগে সব লেকচার স্লাইড এক নোটবুকে আপলোড করে “মাইন্ডম্যাপ” ও “অডিও ওভারভিউ” শুনুন—পড়া মুখস্থ হয়ে যাবে!',
      en: 'Upload all semester slides into one notebook and generate a mind map + audio summary before exams.',
    },
    idealForGoals: ['study', 'research', 'audio-music'],
    websiteUrl: 'https://notebooklm.google.com',
  },
  {
    id: 'model-elicit',
    name: 'Elicit & Consensus',
    maker: 'Elicit / Consensus',
    category: 'research',
    bestForBadge_bn: 'একাডেমিক পেপার ও থিসিস রিসার্চ',
    bestForBadge_en: 'Best for Peer-Reviewed Papers & Thesis Review',
    tagline: {
      bn: 'লক্ষ লক্ষ একাডেমিক জার্নাল ঘেঁটে মুহূর্তেই লিটারেচার রিভিউ টেবিল ও বৈজ্ঞানিক প্রমাণ খুঁজে দেয়।',
      en: 'Search millions of peer-reviewed scientific papers and extract structured literature review tables.',
    },
    whyChoose: {
      bn: 'যখন ইউনিভার্সিটির থিসিস, রিসার্চ প্রপোজাল বা বৈজ্ঞানিক প্রবন্ধের জন্য আসল জার্নাল পেপার দরকার।',
      en: 'Choose for university thesis work, literature reviews, and evidence-backed scientific claims.',
    },
    strengths: [
      { bn: 'বাস্তব একাডেমিক পেপারের মূল ফাইন্ডিংস টেবিল আকারে সাজিয়ে দেয়', en: 'Extracts methodology, sample size, and outcomes into clean tables' },
      { bn: 'কাল্পনিক রেফারেন্স দেয় না—প্রতিটি পেপারের DOI/লিংক থাকে', en: 'Links directly to real published studies and DOIs' },
      { bn: 'কোনো প্রশ্নে বিজ্ঞানীরা কী মত দিয়েছেন তা Consensus মিটারে দেখায়', en: 'Shows scientific consensus across multiple published papers' },
    ],
    watchOut: {
      bn: 'মূলত ইংরেজি একাডেমিক পেপারের জন্য তৈরি; গুরুত্বপূর্ণ পেপারের মূল PDF নিজেও পড়া উচিত।',
      en: 'Focused on English academic literature; always read the full primary paper before citing.',
    },
    banglaSupport: 'basic',
    banglaNote: {
      bn: 'ইংরেজি রিসার্চ প্রশ্ন দিলে সর্বোচ্চ ফলাফল পাওয়া যায়।',
      en: 'Use English research questions for best paper matching.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'শিক্ষার্থীদের জন্য ফ্রি সার্চ কোটা রয়েছে।',
      en: 'Free tier available for student literature searches.',
    },
    studentTip: {
      bn: 'থিসিসের টপিক খুঁজতে ও লিটারেচার রিভিউর প্রাথমিক ২০টি পেপার বাছাই করতে ব্যবহার করুন।',
      en: 'Use it to shortlist your first 20 peer-reviewed papers for any thesis or term paper.',
    },
    idealForGoals: ['research', 'study'],
    websiteUrl: 'https://elicit.com',
  },

  // ===================== DESIGN & SLIDES =====================
  {
    id: 'model-gamma',
    name: 'Gamma AI',
    maker: 'Gamma',
    category: 'design',
    bestForBadge_bn: 'মিনিটেই প্রফেশনাল প্রেজেন্টেশন স্লাইড',
    bestForBadge_en: 'Best for Instant Presentation Decks',
    tagline: {
      bn: 'টপিক বা নোটস পেস্ট করলেই আধুনিক লেআউট, ছবি ও চার্টসহ পূর্ণাঙ্গ প্রেজেন্টেশন তৈরি করে।',
      en: 'Turn a topic outline or study notes into a polished, modern presentation deck in under a minute.',
    },
    whyChoose: {
      bn: 'যখন ক্লাস প্রেজেন্টেশন, প্রজেক্ট পিচ বা সেমিনার স্লাইড খুব দ্রুত কিন্তু সুন্দরভাবে বানাতে চান।',
      en: 'Choose when you need clean, visually balanced slides fast—and exportable to PowerPoint or PDF.',
    },
    strengths: [
      { bn: 'এক ক্লিকেই সুন্দর থিম, আইকন ও কার্ড লেআউট সাজিয়ে দেয়', en: 'Automatic clean layouts, themes, and visual hierarchy' },
      { bn: 'PowerPoint (.pptx) ও PDF হিসেবে ডাউনলোড করে এডিট করা যায়', en: 'Exports cleanly to PowerPoint (.pptx) and PDF' },
      { bn: 'বাংলা ভাষাতেও সুন্দর স্লাইড তৈরি করতে পারে', en: 'Generates structured Bangla presentation decks smoothly' },
    ],
    watchOut: {
      bn: 'স্লাইডের লেখা যেন খুব বেশি না হয়—এডিট করে সংক্ষিপ্ত বুলেট পয়েন্ট রাখা ভালো।',
      en: 'Trim dense paragraphs into concise bullet points before presenting.',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলা টপিক দিয়েই সরাসরি বাংলা প্রেজেন্টেশন স্লাইড বানানো যায়।',
      en: 'Produces clean Bangla slides directly from Bangla prompts.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি ক্রেডিট দিয়ে ১০টির বেশি স্লাইড ডেক তৈরি করা যায়।',
      en: 'Generous free starter credits for multiple decks.',
    },
    studentTip: {
      bn: 'অ্যাসাইনমেন্ট রিপোর্ট পেস্ট করে “১০ স্লাইডের পরিষ্কার ক্লাস প্রেজেন্টেশন বানাও” দিন।',
      en: 'Paste your report outline to generate a crisp 10-slide classroom presentation in seconds.',
    },
    idealForGoals: ['slides', 'art-design'],
    websiteUrl: 'https://gamma.app',
  },
  {
    id: 'model-canva',
    name: 'Canva Magic Studio',
    maker: 'Canva',
    category: 'design',
    bestForBadge_bn: 'পোস্টার, থাম্বনেইল ও সোশ্যাল ডিজাইন',
    bestForBadge_en: 'Best All-in-One Graphic Design Suite',
    tagline: {
      bn: 'ডিজাইন না জেনেও টেমপ্লেট + AI ম্যাজিক এডিট, ব্যাকগ্রাউন্ড রিমুভ ও বাংলা ফন্টে দারুণ ডিজাইন।',
      en: 'Combine thousands of templates with AI background removal, Magic Expand, and effortless Bangla typography.',
    },
    whyChoose: {
      bn: 'যখন বাংলা পোস্টার, ইউটিউব থাম্বনেইল, সিভি (CV) বা ফেসবুক ব্যানার ঝামেলা ছাড়াই বানাতে চান।',
      en: 'Choose for Bangla posters, thumbnails, resumes, and social media graphics with full manual control.',
    },
    strengths: [
      { bn: 'বাংলা ফন্ট ও বাংলা টাইপোগ্রাফি সাজানোর জন্য সবচেয়ে সহজ প্ল্যাটফর্ম', en: 'Best place to add crisp Bangla fonts over AI-generated visuals' },
      { bn: 'Magic Eraser, Background Remover ও Magic Resize দারুণ সময় বাঁচায়', en: 'Magic Eraser, Background Remover, and Resize save hours' },
      { bn: 'AI দিয়ে ছবি বানিয়ে Canva-তে বাংলা হেডলাইন বসালে প্রফেশনাল পোস্টার হয়', en: 'Pair AI art with Canva Bangla headlines for studio-grade posters' },
    ],
    watchOut: {
      bn: 'কিছু ম্যাজিক টুল ও প্রো টেমপ্লেটের জন্য Canva Pro (বা শিক্ষার্থীদের Canva Education) লাগে।',
      en: 'Some Magic tools need Canva Pro (free for eligible schools via Canva for Education).',
    },
    banglaSupport: 'excellent',
    banglaNote: {
      bn: 'বাংলা ফন্ট সাপোর্ট ও বাংলা পোস্টার ডিজাইনে অপ্রতিদ্বন্দ্বী।',
      en: 'Unmatched for Bangla graphic typography and posters.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি ভার্সন খুবই সমৃদ্ধ; শিক্ষকদের ও শিক্ষার্থীদের জন্য বিশেষ প্রোগ্রাম আছে।',
      en: 'Rich free tier plus Canva for Education access.',
    },
    studentTip: {
      bn: 'সেরা কৌশল: Midjourney/Imagen দিয়ে ব্যাকগ্রাউন্ড ছবি বানান, তারপর Canva-তে সুন্দর বাংলা ফন্টে টাইটেল দিন!',
      en: 'Best combo: generate artwork in Imagen/Midjourney, then lay clean Bangla headlines in Canva.',
    },
    idealForGoals: ['thumbnail', 'art-design', 'slides'],
    websiteUrl: 'https://www.canva.com',
  },
  {
    id: 'model-napkin',
    name: 'Napkin AI',
    maker: 'Napkin',
    category: 'design',
    bestForBadge_bn: 'লেখা থেকে মুহূর্তেই ডায়াগ্রাম ও ফ্লোচার্ট',
    bestForBadge_en: 'Best for Turning Text into Visual Diagrams',
    tagline: {
      bn: 'যেকোনো প্যারাগ্রাফ বা নোটস পেস্ট করলেই সাথে সাথে পরিষ্কার ফ্লোচার্ট, মাইন্ডম্যাপ ও ইনফোগ্রাফিক বানায়।',
      en: 'Paste any paragraph or lesson note and instantly convert it into clean flowcharts, mind maps, and infographics.',
    },
    whyChoose: {
      bn: 'যখন প্রেজেন্টেশন, অ্যাসাইনমেন্ট বা ব্লগের জন্য পরিষ্কার ডায়াগ্রাম ও ভিজ্যুয়াল চার্ট দরকার।',
      en: 'Choose when explaining processes, frameworks, or study concepts visually without drawing from scratch.',
    },
    strengths: [
      { bn: 'ডিজাইন দক্ষতা ছাড়াই সেকেন্ডেই বহু স্টাইলের ফ্লোচার্ট ও ডায়াগ্রাম', en: 'Generates multiple clean diagram layouts in seconds' },
      { bn: 'রং, ফন্ট ও আইকন নিজের মতো এডিট করে SVG/PNG ডাউনলোড করা যায়', en: 'Fully editable vector text, colors, and icons (PNG/SVG export)' },
      { bn: 'নোটস মনে রাখা ও ক্লাসে বুঝিয়ে বলার জন্য অসাধারণ', en: 'Makes study notes and slides dramatically easier to understand' },
    ],
    watchOut: {
      bn: 'ছোট ও গোছানো পয়েন্ট পেস্ট করলে ডায়াগ্রাম সবচেয়ে সুন্দর হয়।',
      en: 'Shorter, well-structured text inputs produce the cleanest visuals.',
    },
    banglaSupport: 'good',
    banglaNote: {
      bn: 'বাংলা লেবেল এডিট করে ব্যবহার করা যায়; ইংরেজিতে তাৎক্ষণিক ডায়াগ্রাম খুব নিখুঁত।',
      en: 'Editable labels work smoothly; English auto-diagrams are super crisp.',
    },
    pricingTier: 'freemium',
    pricingNote: {
      bn: 'ফ্রি স্টার্টার প্ল্যানেই প্রচুর ডায়াগ্রাম বানানো যায়।',
      en: 'Generous free starter tier.',
    },
    studentTip: {
      bn: 'অ্যাসাইনমেন্ট বা প্রেজেন্টেশনের লম্বা প্যারাগ্রাফকে ১ ক্লিকে ফ্লোচার্টে বদলে স্লাইডে দিন।',
      en: 'Convert dense textbook paragraphs into clean diagrams for your study sheets or slides.',
    },
    idealForGoals: ['slides', 'study'],
    websiteUrl: 'https://www.napkin.ai',
  },
];

export const STUDENT_GOAL_PRESETS: StudentGoalPreset[] = [
  {
    id: 'study',
    label_bn: 'পড়াশোনা, PDF ও পরীক্ষার নোটস',
    label_en: 'Study, PDFs & Exam Notes',
    recommendedModelIds: ['model-notebooklm', 'model-gemini', 'model-deepseek'],
    advice: {
      bn: 'নিজের বই ও PDF-এর জন্য NotebookLM #১ পছন্দ! পাশাপাশি বড় অধ্যায় বুঝতে Gemini এবং গণিতের ধাপ শিখতে DeepSeek ব্যবহার করুন।',
      en: 'NotebookLM is #1 for your own textbooks & PDFs; pair with Gemini for broad explanations and DeepSeek for step-by-step math.',
    },
  },
  {
    id: 'bangla-writing',
    label_bn: 'বাংলা লেখালেখি, প্রবন্ধ ও স্ক্রিপ্ট',
    label_en: 'Bangla Writing, Essays & Scripts',
    recommendedModelIds: ['model-claude', 'model-gemini', 'model-chatgpt'],
    advice: {
      bn: 'মানবিক ও স্বাভাবিক গদ্যের জন্য Claude, সাবলীল বাংলা প্রকাশভঙ্গির জন্য Gemini, আর দ্রুত ব্রেইনস্টর্মিংয়ের জন্য ChatGPT বেছে নিন।',
      en: 'Pick Claude for natural editorial tone, Gemini for fluent Bangla nuance, and ChatGPT for fast brainstorming.',
    },
  },
  {
    id: 'thumbnail',
    label_bn: 'পোস্টার, ছবি ও ইউটিউব থাম্বনেইল',
    label_en: 'Posters, Images & Thumbnails',
    recommendedModelIds: ['model-imagen', 'model-ideogram', 'model-canva'],
    advice: {
      bn: 'বাস্তবসম্মত ছবির জন্য Google Imagen, ইংরেজি টাইপোগ্রাফির জন্য Ideogram, আর বাংলা হেডলাইন বসিয়ে ফাইনাল ডিজাইনের জন্য Canva Magic ব্যবহার করুন।',
      en: 'Generate realistic art with Imagen or typography with Ideogram, then finalize crisp Bangla titles in Canva.',
    },
  },
  {
    id: 'video-making',
    label_bn: 'ভিডিও, রিলস ও ভয়েসওভার',
    label_en: 'Video, Reels & Voiceover',
    recommendedModelIds: ['model-veo', 'model-kling', 'model-elevenlabs'],
    advice: {
      bn: 'সিনেমাটিক শটের জন্য Google Veo, স্মুথ অ্যানিমেশনে Kling AI, আর প্রাণবন্ত ভয়েসওভারের জন্য ElevenLabs একসাথে দারুণ কাজ করে।',
      en: 'Combine Google Veo or Kling for visual shots with ElevenLabs for natural voiceovers and Suno for background music.',
    },
  },
  {
    id: 'coding',
    label_bn: 'কোডিং শেখা ও ওয়েবসাইট বানানো',
    label_en: 'Learn Coding & Build Websites',
    recommendedModelIds: ['model-aistudio', 'model-cursor', 'model-claude'],
    advice: {
      bn: 'কোডিং ছাড়াই দ্রুত ওয়েব অ্যাপ বানাতে Google AI Studio, আর প্রফেশনাল কোড এডিটরে শিখতে Cursor + Claude সেরা জুটি।',
      en: 'Build live web apps rapidly in Google AI Studio, and master real codebases with Cursor and Claude.',
    },
  },
  {
    id: 'slides',
    label_bn: 'ক্লাস প্রেজেন্টেশন ও ডায়াগ্রাম',
    label_en: 'Presentations & Diagrams',
    recommendedModelIds: ['model-gamma', 'model-napkin', 'model-canva'],
    advice: {
      bn: 'দ্রুত পূর্ণাঙ্গ স্লাইড বানাতে Gamma AI, লেখা থেকে ফ্লোচার্ট বানাতে Napkin AI, আর কাস্টম ফিনিশিংয়ে Canva সেরা।',
      en: 'Generate structured decks in Gamma, clean process diagrams in Napkin AI, and visual polish in Canva.',
    },
  },
];

export function filterAiModels(
  models: AiModelEntry[],
  category: ModelCategoryId | 'all',
  query: string,
  pricing: 'all' | 'free' | 'freemium' | 'paid' = 'all'
): AiModelEntry[] {
  const q = query.trim().toLowerCase();
  return models.filter((m) => {
    if (category !== 'all' && m.category !== category) return false;
    if (pricing !== 'all' && m.pricingTier !== pricing) return false;
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.maker.toLowerCase().includes(q) ||
      m.bestForBadge_bn.toLowerCase().includes(q) ||
      m.bestForBadge_en.toLowerCase().includes(q) ||
      m.tagline.bn.toLowerCase().includes(q) ||
      m.tagline.en.toLowerCase().includes(q) ||
      m.whyChoose.bn.toLowerCase().includes(q) ||
      m.whyChoose.en.toLowerCase().includes(q)
    );
  });
}

export function getModelById(id: string): AiModelEntry | undefined {
  return AI_MODELS_CATALOG.find((m) => m.id === id);
}

export function toggleCompareModelIds(
  current: string[],
  modelId: string,
  maxItems = 3
): string[] {
  if (current.includes(modelId)) {
    return current.filter((id) => id !== modelId);
  }
  if (current.length >= maxItems) {
    return [...current.slice(1), modelId];
  }
  return [...current, modelId];
}
