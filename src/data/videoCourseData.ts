import type { BilingualText } from './types';

export interface VideoPipelineStep {
  stepNumber: number;
  id: string;
  phase_bn: string;
  phase_en: string;
  title_bn: string;
  title_en: string;
  colorHex: string;
  gradientClass: string;
  primaryTool: {
    name: string;
    url: string;
    domain: string;
    badge_bn: string;
    badge_en: string;
  };
  alternativeTools: { name: string; url: string; note_bn: string; note_en: string }[];
  whyBest: BilingualText;
  howToUseSteps: BilingualText[];
  proTip: BilingualText;
  samplePrompt: string;
}

export interface VideoStylePlaybook {
  id: string;
  title_bn: string;
  title_en: string;
  colorHex: string;
  gradientClass: string;
  difficulty_bn: string;
  difficulty_en: string;
  bestFor_bn: string;
  bestFor_en: string;
  stack: string[];
  howItWorks: BilingualText;
  cameraAndMotion: BilingualText;
  readyPrompt: string;
}

export const AI_VIDEO_PIPELINE_STEPS: VideoPipelineStep[] = [
  {
    stepNumber: 1,
    id: 'step-idea',
    phase_bn: 'ধাপ ১ · আইডিয়া ও ভাইরাল হুক',
    phase_en: 'Step 1 · Idea & Viral Hook',
    title_bn: 'দর্শককে থামানোর মতো ভাইরাল আইডিয়া বের করুন',
    title_en: 'Find High-Retention Viral Video Ideas & Hooks',
    colorHex: '#0F766E',
    gradientClass: 'from-teal-700 to-emerald-800',
    primaryTool: {
      name: 'ChatGPT',
      url: 'https://chatgpt.com',
      domain: 'chatgpt.com',
      badge_bn: 'আইডিয়ার জন্য #১',
      badge_en: '#1 for Ideation',
    },
    alternativeTools: [
      { name: 'Google Gemini', url: 'https://gemini.google.com', note_bn: 'ইউটিউব ট্রেন্ড বিশ্লেষণে সেরা', note_en: 'Great for YouTube trend analysis' },
      { name: 'Grok', url: 'https://grok.com', note_bn: 'লাইভ সোশ্যাল ট্রেন্ড খুঁজতে', note_en: 'Best for breaking social trends' },
    ],
    whyBest: {
      bn: 'ভিডিও ভাইরাল হওয়ার ৭০% নির্ভর করে আইডিয়া ও প্রথম ৩ সেকেন্ডের হুকের ওপর। ChatGPT দ্রুত ১০–২০টি ভিন্ন সাইকোলজিক্যাল অ্যাঙ্গেল ও শকিং হুক বের করে দিতে সবচেয়ে এগিয়ে।',
      en: '70% of video reach depends on the idea and first 3-second hook. ChatGPT rapidly brainstorms bold angles, curiosity gaps, and high-retention concepts.',
    },
    howToUseSteps: [
      { bn: 'আপনার চ্যানেলের ক্যাটাগরি (যেমন: AI, ইতিহাস, টেক, মোটিভেশন) বলে ৫টি কৌতূহল-জাগানো টপিক চান।', en: 'Give your niche and ask for 5 curiosity-driven concepts.' },
      { bn: 'প্রতিটি টপিকের জন্য ৩টি করে "প্রথম ৩ সেকেন্ডের হুক" ও ভিজ্যুয়াল থাম্বনেইল কনসেপ্ট নিন।', en: 'Ask for 3 opening 3-second visual + spoken hooks per idea.' },
    ],
    proTip: {
      bn: 'কখনো প্রথম আইডিয়া নিয়েই থামবেন না—বলুন "এখন আরও ৫টি আনকমন ও কন্ট্রোভার্সিয়াল অ্যাঙ্গেল দাও যা বাংলাদেশে এখনো কেউ বানায়নি"।',
      en: 'Push past generic ideas—ask for 5 contrarian or untold angles nobody has covered yet.',
    },
    samplePrompt:
      'তুমি একজন ভাইরাল ফেসবুক রিলস ও ইউটিউব কনটেন্ট স্ট্র্যাটেজিস্ট। টপিক: "AI দিয়ে ভবিষ্যতের চাকরি ও কনটেন্ট ক্রিয়েশন"। এমন ৫টি ভিডিও আইডিয়া দাও যা দেখলেই দর্শক থামবে। প্রতিটির জন্য প্রথম ৩ সেকেন্ডের হুক লাইন এবং ওপেনিং ভিজ্যুয়াল দৃশ্য লিখে দাও।',
  },
  {
    stepNumber: 2,
    id: 'step-research',
    phase_bn: 'ধাপ ২ · গভীর রিসার্চ',
    phase_en: 'Step 2 · Deep Research',
    title_bn: 'ভুল তথ্য ছাড়া চমকপ্রদ ও প্রমাণিত তথ্য সংগ্রহ',
    title_en: 'Source-Verified Deep Research Without Hallucinations',
    colorHex: '#0D9488',
    gradientClass: 'from-teal-700 to-teal-900',
    primaryTool: {
      name: 'Google NotebookLM',
      url: 'https://notebooklm.google.com',
      domain: 'notebooklm.google.com',
      badge_bn: 'রিসার্চের জন্য #১ (ফ্রি)',
      badge_en: '#1 for Research (Free)',
    },
    alternativeTools: [
      { name: 'Perplexity AI', url: 'https://www.perplexity.ai', note_bn: 'লাইভ ওয়েব সোর্স খুঁজতে', note_en: 'Live cited web search' },
      { name: 'Consensus', url: 'https://consensus.app', note_bn: 'বৈজ্ঞানিক প্রমাণ খুঁজতে', note_en: 'Peer-reviewed science evidence' },
    ],
    whyBest: {
      bn: 'সাধারণ চ্যাটবট মাঝে মাঝে বানানো তথ্য দিতে পারে, কিন্তু NotebookLM কেবল আপনার আপলোড করা PDF, আর্টিকেল ও YouTube লিংক থেকেই ১০০% নির্ভুল তথ্য ও অজানা পয়েন্ট বের করে দেয়।',
      en: 'Unlike open chatbots, NotebookLM stays strictly grounded in your uploaded articles, PDFs, and YouTube links—zero hallucinated facts.',
    },
    howToUseSteps: [
      { bn: 'আগে Perplexity দিয়ে টপিকের ওপর ৫টি নির্ভরযোগ্য আর্টিকেল বা ইউটিউব লিংক খুঁজে নিন।', en: 'Find 5 trusted articles or YouTube talks via Perplexity.' },
      { bn: 'সব লিংক NotebookLM-এ যোগ করে সবচেয়ে অবাক করা তথ্য ও গল্পের মূল পয়েন্টগুলো নোট আকারে বের করে নিন।', en: 'Add all sources into NotebookLM and extract the most surprising facts and story arc.' },
    ],
    proTip: {
      bn: 'NotebookLM-এর Mind Map ফিচারে ক্লিক করলে পুরো টপিকের সব কানেকশন এক নজরে দেখতে পারবেন—রিসার্চ আর কখনো হারিয়ে যাবে না!',
      en: 'Use NotebookLM’s Mind Map to visualize every sub-angle before scripting.',
    },
    samplePrompt:
      'আমার দেওয়া সব সোর্স থেকে এই টপিকের ওপর: ১) সবচেয়ে অবাক করার মতো ৫টি সত্য ঘটনা/ডেটা, ২) দর্শকদের সাধারণ ভুল ধারণা বনাম বাস্তবতা, এবং ৩) একটি ৩-ভাগের গল্পের আউটলাইন সহজ বাংলায় দাও।',
  },
  {
    stepNumber: 3,
    id: 'step-script',
    phase_bn: 'ধাপ ৩ · প্রাকৃতিক স্ক্রিপ্ট',
    phase_en: 'Step 3 · Human Scriptwriting',
    title_bn: 'রোবোটিক নয়—হৃদয় ছোঁয়া ও আকর্ষণীয় স্ক্রিপ্ট লিখুন',
    title_en: 'Write Natural, High-Retention Storytelling Scripts',
    colorHex: '#D97706',
    gradientClass: 'from-amber-500 to-orange-600',
    primaryTool: {
      name: 'Claude AI',
      url: 'https://claude.ai',
      domain: 'claude.ai',
      badge_bn: 'স্ক্রিপ্টের জন্য #১',
      badge_en: '#1 for Scripts',
    },
    alternativeTools: [
      { name: 'ChatGPT', url: 'https://chatgpt.com', note_bn: 'Canvas মোডে দ্রুত এডিট করতে', note_en: 'Fast Canvas co-editing' },
      { name: 'Google Gemini', url: 'https://gemini.google.com', note_bn: 'সাবলীল বাংলা অনুবাদে', note_en: 'Fluent Bangla phrasing' },
    ],
    whyBest: {
      bn: 'Claude AI-এর লেখার ধরন সবচেয়ে মানবিক ও গল্পকারের মতো। ছোট ছোট বাক্য, নাটকীয় বিরতি (Pause) এবং দৃশ্য অনুযায়ী ভিজ্যুয়াল ও সাউন্ড কিউ সাজিয়ে দিতে Claude অপ্রতিদ্বন্দ্বী।',
      en: 'Claude writes with natural spoken rhythm, emotional tension, and zero robotic clichés—perfect for high-retention storytelling.',
    },
    howToUseSteps: [
      { bn: 'NotebookLM-এর রিসার্চ বুলেটগুলো কপি করে Claude-এ পেস্ট করুন।', en: 'Paste your NotebookLM research notes into Claude.' },
      { bn: 'টেবিল আকারে [ভয়েসওভার লাইন] + [AI ভিডিও প্রম্পট (ইংরেজি)] + [SFX নোট] একসাথে তৈরি করে নিন।', en: 'Generate a unified table: [Voiceover Line] + [English Video Prompt] + [SFX Cue].' },
    ],
    proTip: {
      bn: 'স্ক্রিপ্ট লেখার পর জোরে জোরে পড়ে দেখুন—যে লাইনগুলো মুখে আটকে যাচ্ছে তা ছোট করে দিন।',
      en: 'Read the script aloud—shorten any sentence that feels stiff or too long for one breath.',
    },
    samplePrompt:
      'নিচের রিসার্চ পয়েন্টগুলো দিয়ে ৬০ সেকেন্ডের একটি শ্বাসরুদ্ধকর বাংলা স্টোরিটেলিং ভিডিও স্ক্রিপ্ট লেখো। শর্ত: কোনো রোবোটিক শব্দ থাকবে না, প্রথম ৩ সেকেন্ডে ধাক্কা দেওয়ার মতো হুক থাকবে, এবং প্রতিটি দৃশ্যের জন্য Google Flow / Higgsfield-এ ব্যবহারের উপযোগী ইংরেজি সিনেমাটিক প্রম্পট পাশে লিখে দাও।',
  },
  {
    stepNumber: 4,
    id: 'step-voice',
    phase_bn: 'ধাপ ৪ · প্রাণবন্ত ভয়েসওভার',
    phase_en: 'Step 4 · Expressive Voiceover',
    title_bn: 'আবেগ, পজ ও স্টুডিও-গ্রেড ভয়েসওভার তৈরি করুন',
    title_en: 'Generate Emotion-Rich Studio Voiceovers',
    colorHex: '#D97706',
    gradientClass: 'from-amber-500 to-amber-600',
    primaryTool: {
      name: 'ElevenLabs',
      url: 'https://elevenlabs.io',
      domain: 'elevenlabs.io',
      badge_bn: 'ভয়েসওভারের জন্য #১',
      badge_en: '#1 for Voiceover',
    },
    alternativeTools: [
      { name: 'Adobe Podcast AI', url: 'https://podcast.adobe.com/enhance', note_bn: 'নিজের কণ্ঠ স্টুডিও মানের করতে', note_en: 'Make your own mic sound studio-grade' },
    ],
    whyBest: {
      bn: 'ElevenLabs-এর কণ্ঠে মানুষের মতো শ্বাস-প্রশ্বাস, আবেগের ওঠানামা এবং স্পষ্ট বাংলা/ইংরেজি উচ্চারণ পাওয়া যায়—যা দর্শককে শেষ পর্যন্ত ধরে রাখে।',
      en: 'ElevenLabs delivers realistic breathing, dramatic pacing, voice cloning, and crystal-clear Bangla & English narration.',
    },
    howToUseSteps: [
      { bn: 'Multilingual v2 মডেল সিলেক্ট করুন এবং আপনার কনটেন্টের মুড অনুযায়ী গম্ভীর বা প্রাণবন্ত ভয়েস বেছে নিন।', en: 'Select Multilingual v2 and choose a voice matching your video mood.' },
      { bn: 'বাংলা উচ্চারণ নিখুঁত করতে গুরুত্বপূর্ণ জায়গায় কমা (,), দাঁড়ি (।) ও ড্যাশ (—) ব্যবহার করুন।', en: 'Use punctuation and dashes to control breathing pauses and dramatic emphasis.' },
    ],
    proTip: {
      bn: 'নিজের কণ্ঠে রেকর্ড করে Adobe Podcast AI-তে Enhance করলেও অরিজিনাল পার্সোনাল ব্র্যান্ড তৈরি হয়!',
      en: 'You can also record your real voice on your phone and run it through Adobe Podcast AI for a 100% authentic personal brand.',
    },
    samplePrompt:
      'Voice Settings: Model = Eleven Multilingual v2 | Stability = 42% | Similarity Boost = 78% | Style = 28% | Speaker Boost = ON. (Add line breaks between dramatic story beats for natural breathing pauses.)',
  },
  {
    stepNumber: 5,
    id: 'step-frames',
    phase_bn: 'ধাপ ৫ · স্টোরিবোর্ড ও ক্যারেক্টার ফ্রেম',
    phase_en: 'Step 5 · Consistent Keyframes',
    title_bn: 'ভিডিওর আগে দুর্দান্ত সিনেমাটিক স্টিল ফ্রেম বানান',
    title_en: 'Generate Consistent Hero Keyframes Before Animating',
    colorHex: '#1E293B',
    gradientClass: 'from-[#161E24] to-[#0B0F13]',
    primaryTool: {
      name: 'Google Imagen / Midjourney',
      url: 'https://labs.google/fx/tools/image-fx',
      domain: 'labs.google',
      badge_bn: 'ফ্রি Imagen / প্রো Midjourney',
      badge_en: 'Free Imagen / Pro Midjourney',
    },
    alternativeTools: [
      { name: 'Midjourney', url: 'https://www.midjourney.com', note_bn: 'সিনেমাটিক --sref স্টাইলের জন্য', note_en: 'Unmatched --sref cinema consistency' },
      { name: 'FLUX.1', url: 'https://bfl.ai', note_bn: 'বাস্তবসম্মত মুখ ও ফটোগ্রাফি', note_en: 'Hyper-real human portraits' },
    ],
    whyBest: {
      bn: 'সরাসরি টেক্সট থেকে ভিডিও বানালে অনেক সময় চরিত্র বদলে যায়। আগে Imagen বা Midjourney দিয়ে স্টিল ছবি বানিয়ে তারপর Image-to-Video করলে সিনেমাটিক কোয়ালিটি ৩ গুণ বেড়ে যায়!',
      en: 'Generating stills first and animating via Image-to-Video gives 3x better visual consistency, lighting, and facial identity.',
    },
    howToUseSteps: [
      { bn: 'পুরো ভিডিওর জন্য একটি নির্দিষ্ট কালার-মুড (যেমন: "warm teal & orange 35mm cinema") সব প্রম্পটে একই রাখুন।', en: 'Keep one shared lighting & film stock keyword across every scene prompt.' },
      { bn: 'রিলসের জন্য 9:16 এবং ইউটিউবের জন্য 16:9 রেশিওতে সব দৃশ্যের ছবি ডাউনলোড করে রাখুন।', en: 'Export all keyframes in 9:16 (Reels) or 16:9 (YouTube).' },
    ],
    proTip: {
      bn: 'হাই-কনট্রাস্ট ছবি (যেমন পেছন থেকে আলো, কুয়াশা, বৃষ্টির ফোঁটা) ভিডিওতে রূপান্তর করলে অসাধারণ ডেপথ তৈরি হয়।',
      en: 'Frames with mist, rim lighting, water reflections, or sparks animate with breathtaking depth.',
    },
    samplePrompt:
      'Ultra-cinematic 35mm film still of a lone Bangladeshi inventor in a cozy dimly lit workshop surrounded by floating holographic blueprints, warm tungsten desk lamp against deep emerald night shadows, shallow depth of field, 8k photorealistic.',
  },
  {
    stepNumber: 6,
    id: 'step-video-gen',
    phase_bn: 'ধাপ ৬ · AI ভিডিও জেনারেশন (সবচেয়ে গুরুত্বপূর্ণ)',
    phase_en: 'Step 6 · AI Video Generation (Core Engine)',
    title_bn: 'Google Flow (ফ্রি Omni 1.2 Flash) ও Higgsfield দিয়ে জাদুকরী ভিডিও',
    title_en: 'Animate Cinema Shots with Google Flow & Higgsfield AI',
    colorHex: '#D97706',
    gradientClass: 'from-amber-500 to-orange-600',
    primaryTool: {
      name: 'Google Flow (Omni 1.2 Flash) + Higgsfield',
      url: 'https://labs.google/fx/tools/flow',
      domain: 'labs.google',
      badge_bn: 'ফ্রিতে Google Flow · ভাইরাল Higgsfield',
      badge_en: 'Free Google Flow · Viral Higgsfield',
    },
    alternativeTools: [
      { name: 'Higgsfield AI', url: 'https://higgsfield.ai', note_bn: 'Crash Zoom ও হলিউড ক্যামেরা মোশন', note_en: 'Crash Zoom & director camera moves' },
      { name: 'Kling AI', url: 'https://klingai.com', note_bn: 'মানুষের স্মুথ মুভমেন্ট ও লিপ-সিঙ্ক', note_en: 'Ultra-smooth human motion & lip-sync' },
      { name: 'Runway Gen-4', url: 'https://runwayml.com', note_bn: 'Act-One ও মোশন ব্রাশ কন্ট্রোল', note_en: 'Act-One & precision studio controls' },
    ],
    whyBest: {
      bn: 'ফ্রিতে সেরা সিনেমাটিক শট, ধারাবাহিক দৃশ্য ও নেটিভ সাউন্ডের জন্য Google Flow (Omni 1.2 Flash / Veo) অসাধারণ; আর ভাইরাল হুক, Crash Zoom, Bullet Time ও কমার্শিয়াল ক্যামেরা অ্যাঙ্গেলের জন্য Higgsfield AI বর্তমানে সবার শীর্ষে।',
      en: 'Google Flow (Omni 1.2 Flash / Veo) is unbeatable for free scene-chained cinema with audio, while Higgsfield AI rules viral camera moves like Crash Zoom and FPV.',
    },
    howToUseSteps: [
      { bn: '১. ভিডিওর প্রথম ৩ সেকেন্ডের ভাইরাল হুকের জন্য Higgsfield AI-এ ছবি আপলোড করে "Crash Zoom" বা "FPV" প্রিসেট দিন।', en: '1. Create your scroll-stopping opening hook in Higgsfield with Crash Zoom or FPV.' },
      { bn: '২. মূল গল্পের ধারাবাহিক দৃশ্যগুলো Google Flow-এ (Omni 1.2 Flash / Veo) "Frames to Video" দিয়ে জেনারেট করুন।', en: '2. Generate continuous story scenes in Google Flow using Frames to Video (Omni 1.2 Flash / Veo).' },
      { bn: '৩. চরিত্রের সূক্ষ্ম কথা বলা বা হাতের নড়াচড়ার দৃশ্যে Kling AI ব্যবহার করুন।', en: '3. Use Kling AI for close-up human acting or natural gestures.' },
    ],
    proTip: {
      bn: 'প্রম্পটে একসাথে ৩–৪টা অ্যাকশন লিখবেন না—প্রতি ৫ সেকেন্ডের ক্লিপে ১টি স্পষ্ট অ্যাকশন + ১টি ক্যামেরা মুভমেন্ট লিখলেই সবচেয়ে রিয়েলিস্টিক ভিডিও আসে!',
      en: 'Golden Rule: 1 clear action + 1 camera move per 5-second clip prevents AI warping.',
    },
    samplePrompt:
      'Smooth slow dolly-in camera movement toward the subject as glowing emerald particles drift gently across the room, subtle natural head turn and determined expression, soft cinematic lens flare, realistic 24fps film motion, crisp details.',
  },
  {
    stepNumber: 7,
    id: 'step-sound-music',
    phase_bn: 'ধাপ ৭ · সাউন্ড ডিজাইন (SFX + BGM)',
    phase_en: 'Step 7 · Sound Design (SFX + BGM)',
    title_bn: 'Claude + ElevenLabs MCP দিয়ে SFX এবং Suno দিয়ে BGM',
    title_en: 'Auto Sound Design via Claude MCP + BGM in Suno AI',
    colorHex: '#0F766E',
    gradientClass: 'from-emerald-800 to-teal-700',
    primaryTool: {
      name: 'Claude MCP + ElevenLabs & Suno AI',
      url: 'https://suno.com',
      domain: 'suno.com',
      badge_bn: 'SFX: Claude+ElevenLabs · BGM: Suno',
      badge_en: 'SFX: Claude MCP · BGM: Suno',
    },
    alternativeTools: [
      { name: 'Claude AI (MCP Connector)', url: 'https://claude.ai', note_bn: 'ElevenLabs কানেক্টরে অটো SFX ও BGM', note_en: 'Connect ElevenLabs MCP for auto SFX' },
      { name: 'ElevenLabs SFX', url: 'https://elevenlabs.io/sound-effects', note_bn: 'সরাসরি কাস্টম সাউন্ড ইফেক্টস', note_en: 'Direct text-to-SFX studio' },
      { name: 'Udio', url: 'https://www.udio.com', note_bn: 'অ্যাকোস্টিক ও সিনেমাটিক মিউজিক', note_en: 'Acoustic & orchestral BGM' },
    ],
    whyBest: {
      bn: 'নীরব AI ভিডিও কখনো সিনেমাটিক লাগে না! Claude-এর Connectors (MCP)-এ ElevenLabs যুক্ত করলে Claude নিজেই স্ক্রিপ্ট বুঝে প্রতিটি শটের জন্য SFX ও অ্যাম্বিয়েন্স তৈরি করে দেয়; আর সরাসরি কপিরাইট-মুক্ত ব্যাকগ্রাউন্ড মিউজিকের (BGM) জন্য Suno AI সেরা।',
      en: 'Sound transforms AI clips into cinema: connect ElevenLabs to Claude via MCP to auto-generate Foley SFX per scene, and compose custom copyright-safe Instrumental BGM in Suno AI.',
    },
    howToUseSteps: [
      { bn: '১. Suno AI-তে Custom Mode → Instrumental অন করে ভিডিওর মুড অনুযায়ী একটি BGM বানান।', en: '1. Compose a clean Instrumental track in Suno matching your story’s emotional arc.' },
      { bn: '২. Claude-এ ElevenLabs MCP কানেক্ট করে (অথবা ElevenLabs SFX-এ গিয়ে) প্রতিটি সিন কাটের জন্য Whoosh, Rain, Riser ও Impact সাউন্ড নিন।', en: '2. Use Claude + ElevenLabs MCP to generate scene-matched ambience, risers, and transition whooshes.' },
    ],
    proTip: {
      bn: 'ভিডিওর একদম প্রথম ১ সেকেন্ডে একটা সূক্ষ্ম Cinematic Boom বা Whoosh SFX দিলে দর্শকের মনোযোগ সাথে সাথেই লক হয়ে যায়!',
      en: 'Drop a subtle cinematic hit or riser in the first 0.5 seconds to hook viewer attention instantly.',
    },
    samplePrompt:
      'Suno BGM (Instrumental ON): "Atmospheric cinematic documentary underscore, warm piano, deep pulsing cello, subtle tension build, clean mix leaving room for voiceover, 90 BPM" | ElevenLabs SFX: "Soft cinematic whoosh transitioning into gentle monsoon rain on glass window, 4 seconds".',
  },
  {
    stepNumber: 8,
    id: 'step-editing',
    phase_bn: 'ধাপ ৮ · ফাইনাল এডিটিং ও অটো-এডিট',
    phase_en: 'Step 8 · Final Editing & AI Auto-Edit',
    title_bn: 'Premiere Pro, CapCut ও AI অটো-এডিটে প্রো ফিনিশিং',
    title_en: 'Assemble, Auto-Edit, Caption & Color-Match Like a Pro',
    colorHex: '#1E293B',
    gradientClass: 'from-[#161E24] to-[#0B0F13]',
    primaryTool: {
      name: 'Premiere Pro AI & CapCut AI',
      url: 'https://www.capcut.com',
      domain: 'capcut.com',
      badge_bn: 'প্রো: Premiere · দ্রুত: CapCut',
      badge_en: 'Pro: Premiere · Fast: CapCut',
    },
    alternativeTools: [
      { name: 'Gling AI', url: 'https://www.gling.ai', note_bn: 'অটো রাফ-কাট ও সাইলেন্স রিমুভ', note_en: 'Auto rough-cut & silence removal' },
      { name: 'Descript', url: 'https://www.descript.com', note_bn: 'লেখা কেটে অটো ভিডিও এডিট', note_en: 'Edit video like a text doc' },
      { name: 'OpusClip', url: 'https://www.opus.pro', note_bn: 'অটো ভাইরাল শর্টস কাটিং', note_en: '1-click viral shorts repurposing' },
      { name: 'Submagic', url: 'https://www.submagic.co', note_bn: 'অটো জুম, বি-রোল ও ক্যাপশন', note_en: 'Auto B-roll, zoom & captions' },
    ],
    whyBest: {
      bn: 'প্রফেশনাল কালার গ্রেডিং, Generative Extend ও অডিও মিক্সিংয়ে Premiere Pro সেরা; দ্রুত রিলস ও বাংলা ক্যাপশনে CapCut AI অসাধারণ; আর সময় বাঁচাতে Gling, Descript, OpusClip ও Submagic দিয়ে অটো-এডিট করা যায়।',
      en: 'Premiere Pro delivers cinema grading & Generative Extend, CapCut dominates fast Reels, and Gling/Descript/OpusClip/Submagic automate rough cuts, zooms, and captions.',
    },
    howToUseSteps: [
      { bn: '১. ভয়েসওভারের তালে প্রতি ২–৩ সেকেন্ডে নতুন ক্লিপ কাটুন (ভিডিও যেন এক জায়গায় স্থির হয়ে না থাকে)।', en: '1. Cut visuals every 2–3 seconds in sync with narration beats.' },
      { bn: '২. সব AI ক্লিপের ওপর একটাই হালকা Color LUT ও Film Grain দিন যাতে পুরো ভিডিও একসাথে শুট করা মনে হয়।', en: '2. Apply one unified Color LUT + subtle grain across all AI clips so every shot blends seamlessly.' },
      { bn: '৩. বোল্ড, স্পষ্ট বাংলা ক্যাপশন যোগ করে 1080p/4K 60fps বা 24fps-এ এক্সপোর্ট করুন।', en: '3. Add bold readable captions and export in crisp 1080p/4K.' },
    ],
    proTip: {
      bn: 'ফেসবুকে আপলোড করার পর আপনার Rayhan AI Studio-র সরাসরি প্রম্পট লিংক (`/p/...`) কমেন্টে বা ManyChat-এ অটো-DM করে দিন—ভিউ ও এনগেজমেন্ট দ্বিগুণ হবে!',
      en: 'Post your Rayhan AI Studio direct prompt link (/p/...) in the comments or via ManyChat Auto-DM to skyrocket engagement!',
    },
    samplePrompt:
      'Final Master Check: 1) Hook visual + SFX in 0-3s | 2) Voiceover at -4dB, BGM ducked at -20dB | 3) Unified Film LUT + 10% Grain | 4) Clean center-safe captions | 5) Direct Rayhan AI Studio Prompt Link ready to share!',
  },
];

export const AI_VIDEO_STYLES: VideoStylePlaybook[] = [
  {
    id: 'style-cinematic-doc',
    title_bn: 'সিনেমাটিক AI ডকুমেন্টারি / ইতিহাস গল্প',
    title_en: 'Cinematic AI Documentary & History',
    colorHex: '#D97706',
    gradientClass: 'from-[#141A20] via-[#0B1F1C] to-[#070A0D]',
    difficulty_bn: 'মাঝারি · সর্বোচ্চ ভিউ',
    difficulty_en: 'Intermediate · High Retention',
    bestFor_bn: 'ফেসবুক লং ভিডিও ও ইউটিউব ডকুমেন্টারি',
    bestFor_en: 'Facebook storytelling & YouTube documentaries',
    stack: ['NotebookLM', 'Claude AI', 'Midjourney / Imagen', 'Google Flow (Omni 1.2 Flash)', 'ElevenLabs', 'Suno AI'],
    howItWorks: {
      bn: 'ঐতিহাসিক বা অজানা ঘটনাকে ৩৫মিমি সিনেমার মতো ভিজ্যুয়ালে সাজিয়ে গম্ভীর ভয়েসওভার ও সাসপেন্স BGM যোগ করা হয়।',
      en: 'Blend source-verified history with 35mm realistic AI footage, deep narration, and cello suspense underscore.',
    },
    cameraAndMotion: {
      bn: 'Slow Dolly In, Subtle Fog Drift, Torchlight Flicker — ধীর ও গম্ভীর ক্যামেরা মুভমেন্ট।',
      en: 'Slow Dolly In, drifting mist, and warm practical lighting—never chaotic fast cuts.',
    },
    readyPrompt:
      'Cinematic 35mm documentary shot of an ancient Bengal river port at twilight in 1650, wooden merchant boats glowing with oil lanterns, mist rising over dark water, slow sweeping drone camera movement, realistic atmospheric rain and distant wooden creaking.',
  },
  {
    id: 'style-3d-pixar',
    title_bn: '৩D পিক্সার / অ্যানিমেটেড স্টোরিটেলিং',
    title_en: '3D Pixar-Style Animated Stories',
    colorHex: '#0F766E',
    gradientClass: 'from-[#064E3B] to-[#0D3B32]',
    difficulty_bn: 'সহজ · দারুণ শেয়ারযোগ্য',
    difficulty_en: 'Beginner-Friendly · Super Shareable',
    bestFor_bn: 'ইসলামিক/মোরাল গল্প, শিশুতোষ ও মোটিভেশনাল রিলস',
    bestFor_en: 'Moral stories, kids tales & motivational reels',
    stack: ['ChatGPT', 'Claude AI', 'Midjourney / Leonardo', 'Kling AI / Google Flow', 'ElevenLabs', 'CapCut AI'],
    howItWorks: {
      bn: 'একই ৩D ক্যারেক্টারের (বড় চোখ, উজ্জ্বল রং, স্পষ্ট এক্সপ্রেশন) ছবি বানিয়ে প্রতিটি দৃশ্য Kling বা Google Flow দিয়ে অ্যানিমেট করা হয়।',
      en: 'Design an expressive 3D character sheet first, keep outfit keywords identical in every prompt, and animate via Kling or Flow.',
    },
    cameraAndMotion: {
      bn: 'Gentle Arc Shot, Expressive Facial Close-Up, Warm Rim Lighting।',
      en: 'Gentle character arc shots with soft golden Pixar rim light and crisp expressions.',
    },
    readyPrompt:
      '3D Pixar-inspired animation style, a curious 8-year-old Bangladeshi boy wearing a green hoodie holding a glowing floating book inside a magical library, warm golden sparkles, soft depth of field, smooth expressive eye blink and gentle smile, slow push-in camera.',
  },
  {
    id: 'style-viral-vfx',
    title_bn: 'ভাইরাল VFX ও কমার্শিয়াল প্রোডাক্ট অ্যাড',
    title_en: 'Viral VFX & Luxury Product Commercial',
    colorHex: '#D97706',
    gradientClass: 'from-amber-600 to-orange-700',
    difficulty_bn: 'প্রো হুক · ব্র্যান্ড কাজের জন্য সেরা',
    difficulty_en: 'Pro Hook · Best for Brand Clients',
    bestFor_bn: 'প্রোডাক্ট বিজ্ঞাপন, ই-কমার্স ও হাই-ইম্প্যাক্ট ব্র্যান্ড রিলস',
    bestFor_en: 'Product commercials, e-commerce & high-impact brand reels',
    stack: ['Google Imagen / FLUX', 'Higgsfield AI', 'Google Flow', 'ElevenLabs SFX', 'Premiere Pro AI'],
    howItWorks: {
      bn: 'আসল প্রোডাক্টের ছবি হাই-এন্ড স্টুডিও ব্যাকগ্রাউন্ডে বসিয়ে Higgsfield-এর Crash Zoom, FPV বা Water Splash ইফেক্টে ৫ সেকেন্ডের চোখ-ধাঁধানো বিজ্ঞাপন বানানো হয়।',
      en: 'Place a crisp product frame into Higgsfield with Crash Zoom or Liquid Splash motion and layer sharp Foley SFX in Premiere.',
    },
    cameraAndMotion: {
      bn: 'High-Speed Crash Zoom, 360 Orbit, Slow-Motion Splash & Sparks।',
      en: 'High-speed Crash Zoom, 360 macro orbit, and slow-motion particle bursts.',
    },
    readyPrompt:
      'Luxury commercial macro shot of an emerald glass perfume bottle standing on wet black obsidian stone, explosive golden water splash frozen in ultra slow motion, dramatic studio rim light, fast FPV orbit camera sweep, crisp 4k advertising cinematography.',
  },
  {
    id: 'style-faceless-explainer',
    title_bn: 'ফেসলেস টেক / AI টিপস ভাইরাল রিলস',
    title_en: 'Faceless Tech & AI Tips Viral Reels',
    colorHex: '#0F766E',
    gradientClass: 'from-teal-700 to-emerald-800',
    difficulty_bn: 'সহজ · দ্রুত গ্রোথ',
    difficulty_en: 'Fast Production · Rapid Growth',
    bestFor_bn: 'টেক, AI টিউটোরিয়াল, ফ্যাক্টস ও সেলফ-ইম্প্রুভমেন্ট পেজ',
    bestFor_en: 'Tech tips, AI news & educational pages',
    stack: ['ChatGPT', 'Claude AI', 'Napkin AI / Canva', 'Google Flow', 'ElevenLabs', 'Submagic / CapCut'],
    howItWorks: {
      bn: 'ক্রিস্প ভয়েসওভার, ২ সেকেন্ড পরপর হাই-টেক AI ভিজ্যুয়াল/ইনফোগ্রাফিক এবং বোল্ড বাংলা ক্যাপশন দিয়ে দ্রুত প্রোডাকশন।',
      en: 'Combine punchy voiceover with 2-second visual cuts, Napkin diagrams, and animated word-by-word captions.',
    },
    cameraAndMotion: {
      bn: 'Fast Snap Zooms, Clean Motion Graphics, Crisp UI Screen Overlays।',
      en: 'Snappy zooms, clean infographics, and kinetic typography overlays.',
    },
    readyPrompt:
      'Futuristic minimalist obsidian glass desk glowing with subtle gold and emerald-teal AI holographic icons representing video, audio, and code, smooth lateral tracking shot, sleek studio lighting, ultra crisp 4k.',
  },
  {
    id: 'style-ai-avatar',
    title_bn: 'AI অ্যাভাটার উপস্থাপক ও অনলাইন কোর্স',
    title_en: 'AI Presenter Avatar & Course Videos',
    colorHex: '#1E293B',
    gradientClass: 'from-[#141A20] to-[#0A0E12]',
    difficulty_bn: 'সহজ · ক্যামেরা ছাড়াই উপস্থাপনা',
    difficulty_en: 'Easy · Zero Camera Setup',
    bestFor_bn: 'নিউজ আপডেট, কোর্স লেসন ও ব্র্যান্ড অ্যানাউন্সমেন্ট',
    bestFor_en: 'News updates, online lessons & brand explainers',
    stack: ['Claude AI', 'ElevenLabs', 'HeyGen', 'Gamma AI', 'CapCut AI'],
    howItWorks: {
      bn: 'ক্যামেরা-লাইটিং ছাড়াই নিজের ডিজিটাল টুইন বা স্টুডিও অ্যাভাটার দিয়ে নিখুঁত লিপ-সিঙ্কড উপস্থাপনা তৈরি।',
      en: 'Pair a Claude script and ElevenLabs voice with HeyGen digital avatars for studio-ready talking presenters.',
    },
    cameraAndMotion: {
      bn: 'Clean Medium Shot + Picture-in-Picture B-roll Cutaways।',
      en: 'Clean medium presenter framing interspersed with B-roll and slide cutaways.',
    },
    readyPrompt:
      'Studio presenter setup: clean soft key light, shallow depth-of-field bookshelf background, natural hand gestures, friendly warm eye contact, cut to full-screen B-roll every 6 seconds.',
  },
  {
    id: 'style-surreal-art',
    title_bn: 'হাইপার-রিয়েল ফ্যান্টাসি ও মিনিয়েচার ওয়ার্ল্ড',
    title_en: 'Hyper-Real Fantasy & Miniature Worlds',
    colorHex: '#D97706',
    gradientClass: 'from-amber-600 to-amber-800',
    difficulty_bn: 'ভাইরাল অ্যালগরিদম ফেভারিট',
    difficulty_en: 'Algorithm Favorite',
    bestFor_bn: 'ইনস্টাগ্রাম ও ফেসবুক রিলস মিলিয়ন ভিউ কনটেন্ট',
    bestFor_en: 'Scroll-stopping million-view social reels',
    stack: ['Midjourney', 'Higgsfield AI', 'Google Flow (Omni 1.2 Flash)', 'Claude + ElevenLabs MCP SFX'],
    howItWorks: {
      bn: 'কল্পনাতীত দৃশ্য—যেমন কফির কাপের ভেতর ছোট্ট শহর বা মেঘের ওপর রেলগাড়ি—ASMR সাউন্ডসহ তৈরি করলে দর্শক বারবার লুপ করে দেখে।',
      en: 'Impossible surreal miniature worlds paired with hyper-crisp ASMR Foley SFX drive huge watch-time loops.',
    },
    cameraAndMotion: {
      bn: 'Tilt-Shift Macro Lens, Gentle Orbital Float, Crisp ASMR Soundscape।',
      en: 'Tilt-shift macro lens look, smooth floating orbit, and tactile ASMR sound effects.',
    },
    readyPrompt:
      'Tilt-shift macro cinematography of a miniature bustling Dhaka rickshaw street built inside a steaming ceramic teacup on a wooden cafe table, tiny glowing streetlamps, gentle steam clouds drifting upward, ultra-sharp micro details, soothing ASMR rain and porcelain clink.',
  },
];
