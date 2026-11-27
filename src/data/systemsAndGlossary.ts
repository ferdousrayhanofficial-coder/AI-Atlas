import type {
  AiSystemApproach,
  GlossaryTerm,
  GoalSuggestion,
  LearningPathStage,
} from './types';

export const AI_SYSTEMS_APPROACHES: AiSystemApproach[] = [
  {
    id: 'sys-generative',
    title_bn: 'জেনারেটিভ AI',
    title_en: 'Generative AI',
    summary: {
      bn: 'অতীত ডেটার প্যাটার্ন শিখে সম্পূর্ণ নতুন লেখা, ছবি, অডিও, কোড বা ভিডিও তৈরি করে।',
      en: 'Creates brand-new text, images, audio, code, or video based on learned patterns.',
    },
    how_it_works: {
      bn: 'ট্রান্সফরমার বা ডিফিউশন মডেল বিপুল ডেটার সম্ভাব্যতা বিন্যাস শিখে নতুন ও মৌলিক আউটপুট তৈরি করে।',
      en: 'Transformer and diffusion models learn probability distributions over data to synthesize original outputs.',
    },
    key_difference: {
      bn: 'এটি কেবল শ্রেণিবিন্যাস বা পূর্বাভাস দেয় না—নতুন কনটেন্ট বা সমাধান তৈরি করে।',
      en: 'Synthesizes new artifacts rather than merely labeling or predicting existing values.',
    },
    examples: [
      { bn: 'ব্লগ বা স্ক্রিপ্ট লেখা, নতুন ছবি আঁকা, কোড তৈরি', en: 'Drafting scripts, generating artwork, writing software code' },
    ],
    related_capability_ids: ['cap-text-language', 'cap-image-generation', 'cap-video-generation', 'cap-music-singing'],
    icon: 'Sparkles',
    accent: '#38BDF8',
  },
  {
    id: 'sys-predictive',
    title_bn: 'প্রেডিক্টিভ AI',
    title_en: 'Predictive AI',
    summary: {
      bn: 'ঐতিহাসিক সংখ্যা ও সময়ের ডেটা বিশ্লেষণ করে ভবিষ্যৎ মান, চাহিদা বা ঝুঁকি অনুমান করে।',
      en: 'Analyzes historical numerical and time-series data to forecast future values or risks.',
    },
    how_it_works: {
      bn: 'পরিসংখ্যানগত রিগ্রেশন, ট্রি-ভিত্তিক মডেল ও টাইম-সিরিজ নেটওয়ার্ক অতীত প্রবণতা থেকে সম্ভাব্যতা হিসাব করে।',
      en: 'Regression, gradient boosting, and time-series networks project trends and confidence bands.',
    },
    key_difference: {
      bn: 'নতুন ছবি বা লেখা নয়—সংখ্যাগত পূর্বাভাস ও ঝুঁকির সম্ভাবনা নির্ণয়ই এর মূল কাজ।',
      en: 'Outputs numerical forecasts and probabilities rather than creative media.',
    },
    examples: [
      { bn: 'আবহাওয়া পূর্বাভাস, বিক্রয় চাহিদা অনুমান, যন্ত্র নষ্ট হওয়ার আগাম সংকেত', en: 'Weather forecasting, retail demand planning, predictive maintenance' },
    ],
    related_capability_ids: ['cap-prediction', 'cap-data-science'],
    icon: 'TrendingUp',
    accent: '#F59E0B',
  },
  {
    id: 'sys-classification',
    title_bn: 'ক্লাসিফিকেশন AI',
    title_en: 'Classification AI',
    summary: {
      bn: 'যেকোনো ইনপুটকে পূর্বনির্ধারিত নির্দিষ্ট শ্রেণি বা ক্যাটাগরিতে ভাগ করে।',
      en: 'Assigns incoming inputs into discrete, predefined categories or labels.',
    },
    how_it_works: {
      bn: 'লেবেলযুক্ত উদাহরণ দেখে বৈশিষ্ট্যগুলোর সীমারেখা (Decision Boundary) শিখে নেয়।',
      en: 'Learns decision boundaries from labeled examples to route or tag unseen items.',
    },
    key_difference: {
      bn: 'নির্দিষ্ট তালিকার মধ্য থেকে সঠিক লেবেল বেছে নেয়; অজানা নতুন কনটেন্ট তৈরি করে না।',
      en: 'Selects from known classes rather than generating open-ended outputs.',
    },
    examples: [
      { bn: 'স্প্যাম ইমেইল ছাঁটাই, সাপোর্ট টিকিট ক্যাটাগরি, ইতিবাচক/নেতিবাচক রিভিউ ভাগ করা', en: 'Spam filtering, support ticket routing, sentiment tagging' },
    ],
    related_capability_ids: ['cap-text-language', 'cap-data-science', 'cap-security-governance'],
    icon: 'Tags',
    accent: '#2DD4BF',
  },
  {
    id: 'sys-recognition',
    title_bn: 'রিকগনিশন ও ডিটেকশন AI',
    title_en: 'Recognition & Detection AI',
    summary: {
      bn: 'ছবি, ভিডিও বা অডিওর ভেতর নির্দিষ্ট বস্তু, লেখা, শব্দ বা অসঙ্গতি চিহ্নিত করে।',
      en: 'Locates and identifies objects, speech, faces, defects, or anomalies inside visual or audio signals.',
    },
    how_it_works: {
      bn: 'কম্পিউটার ভিশন ও অডিও ডিটেক্টর ফ্রেমের নির্দিষ্ট অবস্থান (Bounding Box) বা তরঙ্গের প্যাটার্ন শনাক্ত করে।',
      en: 'Vision and acoustic detectors scan pixel regions or spectrograms to locate and label targets.',
    },
    key_difference: {
      bn: 'পুরো ফাইলকে শুধু একটি লেবেল নয়—ছবির ভেতর ঠিক কোথায় কী আছে তা চিহ্নিত করে।',
      en: 'Pinpoints exact spatial or temporal locations of objects and events inside raw media.',
    },
    examples: [
      { bn: 'কারখানায় ত্রুটিপূর্ণ পণ্য ধরা, মেডিক্যাল স্ক্যানে দাগ চিহ্নিতকরণ, OCR লেখা পড়া', en: 'Factory defect detection, medical scan highlighting, OCR text reading' },
    ],
    related_capability_ids: ['cap-multimodal', 'cap-photo-editing', 'cap-vfx'],
    icon: 'ScanSearch',
    accent: '#60A5FA',
  },
  {
    id: 'sys-recommendation',
    title_bn: 'রিকমেন্ডেশন সিস্টেম',
    title_en: 'Recommendation Systems',
    summary: {
      bn: 'ব্যবহারকারীর আগ্রহ, ইতিহাস ও সাদৃশ্য বুঝে সবচেয়ে প্রাসঙ্গিক কনটেন্ট বা পণ্য সাজিয়ে দেয়।',
      en: 'Ranks and suggests the most relevant items, videos, courses, or products for each user.',
    },
    how_it_works: {
      bn: 'কোলাবোরেটিভ ফিল্টারিং ও এম্বেডিং ম্যাচিং দিয়ে ব্যবহারকারী ও আইটেমের পারস্পরিক প্রাসঙ্গিকতা হিসাব করে।',
      en: 'Uses collaborative filtering and vector embeddings to rank items by predicted relevance.',
    },
    key_difference: {
      bn: 'ব্যক্তিগতকৃত র‍্যাংকিং ও আবিষ্কারের ওপর কেন্দ্রীভূত।',
      en: 'Focuses on personalized ranking and discovery across large catalogs.',
    },
    examples: [
      { bn: 'YouTube ভিডিও সাজেশন, ই-কমার্স পণ্য সুপারিশ, শেখার পরবর্তী কোর্স দেখানো', en: 'Video feeds, e-commerce suggestions, adaptive course recommendations' },
    ],
    related_capability_ids: ['cap-search-retrieval', 'cap-data-science'],
    icon: 'Compass',
    accent: '#A78BFA',
  },
  {
    id: 'sys-conversational',
    title_bn: 'কনভার্সেশনাল AI',
    title_en: 'Conversational AI',
    summary: {
      bn: 'মানুষের সাথে ধারাবাহিক স্বাভাবিক কথোপকথনে (টেক্সট বা ভয়েস) প্রসঙ্গ মনে রেখে উত্তর দেয়।',
      en: 'Maintains multi-turn natural dialogue across text or speech with context awareness.',
    },
    how_it_works: {
      bn: 'ডায়ালগ হিস্ট্রি, ইনটেন্ট বোঝা ও রেসপন্স জেনারেশন একসাথে চালিয়ে প্রাকৃতিক সংলাপ বজায় রাখে।',
      en: 'Combines dialogue state tracking, language understanding, and contextual generation.',
    },
    key_difference: {
      bn: 'একবারের কমান্ড নয়—দুই পক্ষের ধারাবাহিক কথোপকথন ও প্রসঙ্গ ধরে রাখাই এর বৈশিষ্ট্য।',
      en: 'Designed for interactive multi-turn dialogue rather than single-shot queries.',
    },
    examples: [
      { bn: 'AI Atlas গাইড চ্যাটবট, ভাষা চর্চার ভয়েস টিউটর, কাস্টমার হেল্প ডেস্ক', en: 'AI Atlas Guide chatbot, language tutors, interactive customer support' },
    ],
    related_capability_ids: ['cap-text-language', 'cap-voice-speech'],
    icon: 'MessageSquare',
    accent: '#34D399',
  },
  {
    id: 'sys-agentic',
    title_bn: 'এজেন্টিক AI',
    title_en: 'Agentic AI',
    summary: {
      bn: 'শুধু পরামর্শ নয়—লক্ষ্য পূরণে নিজে ধাপ পরিকল্পনা করে, টুল চালায় এবং ফলাফল যাচাই করে।',
      en: 'Autonomously plans steps, calls external tools/APIs, checks outcomes, and iterates toward a goal.',
    },
    how_it_works: {
      bn: 'রিজনিং + মেমরি + টুল ব্যবহার + ফিডব্যাক লুপ যুক্ত করে বহুমুখী কাজ সম্পন্ন করে।',
      en: 'Executes Plan → Act → Observe → Refine loops with structured tool access.',
    },
    key_difference: {
      bn: 'সাধারণ চ্যাটবট শুধু উত্তর লেখে; এজেন্টিক AI সফটওয়্যারে বাস্তব পদক্ষেপ গ্রহণ করে।',
      en: 'Takes multi-step goal-directed actions using tools rather than only replying with text.',
    },
    examples: [
      { bn: 'স্বয়ংক্রিয় কোডিং এজেন্ট, রিসার্চ-টু-রিপোর্ট এজেন্ট, মাল্টি-অ্যাপ অপারেশনস এজেন্ট', en: 'Autonomous coding agents, research-to-report pipelines, workflow agents' },
    ],
    related_capability_ids: ['cap-agents', 'cap-automation', 'cap-reasoning'],
    icon: 'Cpu',
    accent: '#A855F7',
  },
  {
    id: 'sys-rl',
    title_bn: 'রিইনফোর্সমেন্ট লার্নিং',
    title_en: 'Reinforcement Learning',
    summary: {
      bn: 'পরিবেশে চেষ্টা-ভুল (Trial & Error) ও পুরস্কার-শাস্তির ফিডব্যাকের মাধ্যমে সেরা কৌশল শেখে।',
      en: 'Learns optimal decision policies through trial-and-error interaction and reward signals.',
    },
    how_it_works: {
      bn: 'এজেন্ট পরিবেশে অ্যাকশন নেয় এবং দীর্ঘমেয়াদি পুরস্কার (Reward) সর্বোচ্চ করার নীতি ক্রমাগত উন্নত করে।',
      en: 'An agent interacts with an environment and updates its policy to maximize cumulative reward.',
    },
    key_difference: {
      bn: 'আগে থেকে লেখা উত্তর দেখে নয়—নিজে অনুশীলন ও ফিডব্যাক পেয়ে কৌশল শেখে।',
      en: 'Learns through interactive rewards rather than static labeled input-output pairs.',
    },
    examples: [
      { bn: 'দাবা/গো খেলায় দক্ষতা, রোবটের হাঁটা শেখা, এনার্জি গ্রিড অপ্টিমাইজেশন', en: 'Game mastery, robotic locomotion, dynamic energy grid control' },
    ],
    related_capability_ids: ['cap-robotics', 'cap-simulation-twins', 'cap-reasoning'],
    icon: 'GitBranch',
    accent: '#F97316',
  },
  {
    id: 'sys-embodied',
    title_bn: 'এমবডিড AI (ভৌত বুদ্ধিমত্তা)',
    title_en: 'Embodied AI',
    summary: {
      bn: 'সেন্সর ও যান্ত্রিক শরীরের (রোবট, ড্রোন, গাড়ি) মাধ্যমে বাস্তব ভৌত জগতে কাজ করা AI।',
      en: 'Intelligence embedded in physical bodies—robots, drones, or vehicles—that perceive and act in real space.',
    },
    how_it_works: {
      bn: 'ক্যামেরা, স্পর্শ ও দূরত্ব সেন্সরের তথ্য তাৎক্ষণিকভাবে মোটর কন্ট্রোলে রূপান্তর করে।',
      en: 'Connects real-time visual, depth, and tactile perception directly to physical actuators.',
    },
    key_difference: {
      bn: 'কেবল স্ক্রিন বা সফটওয়্যারে সীমাবদ্ধ নয়—বাস্তব মাধ্যাকর্ষণ, সংঘর্ষ ও বস্তুর সাথে মিথস্ক্রিয়া করে।',
      en: 'Operates under real-world physics, safety, and mechanical constraints.',
    },
    examples: [
      { bn: 'গুদামের রোবট, কৃষি ড্রোন, চালক-সহায়ক স্বয়ংক্রিয় গাড়ি', en: 'Warehouse robots, agricultural drones, autonomous vehicles' },
    ],
    related_capability_ids: ['cap-robotics', 'cap-spatial-computing', 'cap-multimodal'],
    icon: 'Bot',
    accent: '#EF4444',
  },
  {
    id: 'sys-hybrid',
    title_bn: 'হাইব্রিড AI সিস্টেম',
    title_en: 'Hybrid AI Systems',
    summary: {
      bn: 'জেনারেটিভ মডেল, রুল-বেসড লজিক, সার্চ ডেটাবেস ও ফিজিক্স ইঞ্জিনকে একত্রে যুক্ত করে নির্ভরযোগ্য সমাধান তৈরি।',
      en: 'Combines neural models with deterministic rules, search databases (RAG), or symbolic solvers for reliability.',
    },
    how_it_works: {
      bn: 'প্রতিটি কাজের জন্য সেরা পদ্ধতি বেছে নেওয়া হয়—যেমন গাণিতিক হিসাব কোড দিয়ে এবং ভাষার ব্যাখ্যা LLM দিয়ে।',
      en: 'Delegates exact computation or policy checks to deterministic code while using AI for language and perception.',
    },
    key_difference: {
      bn: 'একটি মাত্র মডেলের ওপর অন্ধ নির্ভরতা না করে নির্ভুলতা ও সৃজনশীলতার ভারসাম্য আনে।',
      en: 'Blends neural flexibility with deterministic accuracy and auditability.',
    },
    examples: [
      { bn: 'RAG + ভেরিফায়েড ডাটাবেস চ্যাটবট, ফিজিক্স সিমুলেটর + AI সারোগেট', en: 'RAG-grounded enterprise bots, physics-informed industrial twins' },
    ],
    related_capability_ids: ['cap-search-retrieval', 'cap-security-governance', 'cap-simulation-twins'],
    icon: 'Layers',
    accent: '#6366F1',
  },
];

export const AI_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'gl-prompt',
    term_en: 'Prompt',
    term_bn: 'প্রম্পট (নির্দেশনা)',
    category: 'Foundations',
    definition: {
      bn: 'AI মডেলকে যে লিখিত, মৌখিক বা ছবি-ভিত্তিক নির্দেশনা দেওয়া হয় তাকে প্রম্পট বলে। প্রম্পট যত স্পষ্ট হয়, উত্তর তত নির্ভুল হয়।',
      en: 'The instruction, question, or context you give an AI model to guide its response.',
    },
    example: {
      bn: '“নতুনদের জন্য ৫ লাইনে ক্লাউড কম্পিউটিং কী তা বাংলায় বোঝাও।”',
      en: '"Explain cloud computing in 5 plain sentences for a first-time learner."',
    },
    related_category_ids: ['cap-text-language'],
  },
  {
    id: 'gl-llm',
    term_en: 'LLM (Large Language Model)',
    term_bn: 'লার্জ ল্যাঙ্গুয়েজ মডেল',
    category: 'Models',
    definition: {
      bn: 'বিপুল পরিমাণ লেখা ও কোডে প্রশিক্ষিত বৃহৎ AI মডেল, যা ভাষা বুঝতে, অনুবাদ করতে, যুক্তি দিতে ও নতুন লেখা তৈরি করতে পারে।',
      en: 'A large neural network trained on massive text and code corpora to understand and generate human language.',
    },
    example: { bn: 'Gemini, ChatGPT বা Claude হলো LLM-এর পরিচিত উদাহরণ।', en: 'Gemini, ChatGPT, and Claude are widely known LLMs.' },
    related_category_ids: ['cap-text-language', 'cap-reasoning'],
  },
  {
    id: 'gl-token',
    term_en: 'Token',
    term_bn: 'টোকেন',
    category: 'Models',
    definition: {
      bn: 'AI মডেল লেখা পড়ার সময় বাক্যকে ছোট ছোট শব্দাংশে ভাগ করে—প্রতিটি অংশকে টোকেন বলে। ইংরেজিতে সাধারণত ৩–৪ অক্ষরে ১ টোকেন হয়।',
      en: 'The smallest unit of text (a word piece, syllable, or character) processed by a language model.',
    },
    example: { bn: 'মডেলের কনটেক্সট সীমা ও API খরচ টোকেনের সংখ্যা দিয়ে হিসাব করা হয়।', en: 'Model context limits and API usage are measured in tokens.' },
    related_category_ids: ['cap-text-language'],
  },
  {
    id: 'gl-neural-network',
    term_en: 'Neural Network',
    term_bn: 'নিউরাল নেটওয়ার্ক',
    category: 'Architecture',
    definition: {
      bn: 'মানুষের মস্তিষ্কের স্নায়ুকোষের ধারণা থেকে অনুপ্রাণিত স্তরে স্তরে সাজানো গাণিতিক নেটওয়ার্ক, যা ডেটা থেকে জটিল প্যাটার্ন শেখে।',
      en: 'Layered mathematical nodes inspired by brain neurons that learn complex patterns from data.',
    },
    example: { bn: 'ছবিতে বিড়াল বা কুকুর চেনা কিংবা কণ্ঠস্বর বোঝায় নিউরাল নেটওয়ার্ক কাজ করে।', en: 'Powers image recognition, speech transcription, and modern LLMs.' },
    related_category_ids: ['cap-multimodal', 'cap-data-science'],
  },
  {
    id: 'gl-generative-ai',
    term_en: 'Generative AI',
    term_bn: 'জেনারেটিভ AI',
    category: 'Paradigms',
    definition: {
      bn: 'এমন AI যা শুধু তথ্য বিশ্লেষণ করে না, বরং নির্দেশনা অনুযায়ী নতুন লেখা, ছবি, সুর, কোড বা ভিডিও সৃষ্টি করতে পারে।',
      en: 'AI systems capable of producing original text, images, music, code, or video.',
    },
    example: { bn: 'টেক্সট থেকে ছবি তৈরি বা ভিডিও স্ক্রিপ্ট লেখা।', en: 'Text-to-image synthesis or drafting an original video script.' },
    related_category_ids: ['cap-image-generation', 'cap-video-generation'],
  },
  {
    id: 'gl-model',
    term_en: 'AI Model',
    term_bn: 'AI মডেল',
    category: 'Models',
    definition: {
      bn: 'প্রশিক্ষণ শেষে তৈরি হওয়া গাণিতিক ওজন (Weights) ও কাঠামোর ফাইল, যা নতুন ইনপুট পেলে পূর্বাভাস বা উত্তর তৈরি করে।',
      en: 'The trained mathematical program (architecture + learned weights) that processes inputs to produce outputs.',
    },
    example: { bn: 'ভয়েস চেনার মডেল, ছবি বানানোর মডেল বা আবহাওয়ার পূর্বাভাস মডেল।', en: 'Speech recognition models, image diffusion models, or weather models.' },
    related_category_ids: ['cap-multimodal'],
  },
  {
    id: 'gl-training',
    term_en: 'Training',
    term_bn: 'ট্রেইনিং (প্রশিক্ষণ)',
    category: 'Lifecycle',
    definition: {
      bn: 'বিপুল উদাহরণ দেখিয়ে ভুল কমিয়ে AI মডেলের অভ্যন্তরীণ গাণিতিক মানগুলো শেখানোর প্রক্রিয়া।',
      en: 'The compute-intensive phase where a model adjusts internal weights by learning from massive example datasets.',
    },
    example: { bn: 'হাজারো এক্স-রে ছবি দেখিয়ে মডেলকে রোগের চিহ্ন চেনানো।', en: 'Showing thousands of labeled examples so a vision model learns patterns.' },
    related_category_ids: ['cap-data-science'],
  },
  {
    id: 'gl-inference',
    term_en: 'Inference',
    term_bn: 'ইনফারেন্স',
    category: 'Lifecycle',
    definition: {
      bn: 'প্রশিক্ষণ শেষ হওয়া একটি AI মডেল ব্যবহার করে বাস্তবে কোনো প্রশ্নের উত্তর বা পূর্বাভাস পাওয়ার মুহূর্ত।',
      en: 'Running a trained AI model on live user input to generate an answer, image, or prediction.',
    },
    example: { bn: 'আপনি চ্যাটবটে প্রশ্ন করে যখন উত্তর পাচ্ছেন—তখন ইনফারেন্স চলছে।', en: 'Every time you submit a prompt and receive a reply, inference runs.' },
    related_category_ids: ['cap-coding', 'cap-agents'],
  },
  {
    id: 'gl-api',
    term_en: 'API (Application Programming Interface)',
    term_bn: 'এপিআই (API)',
    category: 'Engineering',
    definition: {
      bn: 'একটি সফটওয়্যার বা ওয়েবসাইটের সাথে AI মডেল বা অন্য সার্ভিসের নিরাপদ যোগাযোগের সেতু।',
      en: 'A structured interface that lets apps and websites securely send requests to AI models or external services.',
    },
    example: { bn: 'AI ATLAS-এর চ্যাট গাইড সার্ভার-সাইড API দিয়ে AI মডেলের সাথে কথা বলে।', en: 'AI ATLAS connects its chat guide to the AI model via a server-side API route.' },
    related_category_ids: ['cap-coding', 'cap-automation'],
  },
  {
    id: 'gl-agent',
    term_en: 'AI Agent',
    term_bn: 'AI এজেন্ট',
    category: 'Paradigms',
    definition: {
      bn: 'লক্ষ্যভিত্তিক AI সিস্টেম যা নিজে ধাপ পরিকল্পনা করে, সফটওয়্যার টুল ব্যবহার করে এবং ফলাফল যাচাই করে কাজ সম্পন্ন করে।',
      en: 'An autonomous AI workflow that plans, calls tools, inspects feedback, and completes multi-step goals.',
    },
    example: { bn: 'ওয়েব রিসার্চ করে টেবিল সাজিয়ে রিপোর্ট তৈরি করে দেওয়া এজেন্ট।', en: 'An agent that searches docs, verifies numbers, and compiles a brief.' },
    related_category_ids: ['cap-agents', 'cap-automation'],
  },
  {
    id: 'gl-rag',
    term_en: 'RAG (Retrieval-Augmented Generation)',
    term_bn: 'র‍্যাগ (তথ্য উদ্ধার-ভিত্তিক উত্তর)',
    category: 'Engineering',
    definition: {
      bn: 'উত্তর লেখার আগে নিজস্ব নির্ভরযোগ্য নথি বা ডাটাবেস থেকে প্রাসঙ্গিক অংশ খুঁজে এনে সেই প্রমাণের ওপর ভিত্তি করে AI উত্তর তৈরির পদ্ধতি।',
      en: 'Fetching relevant verified passages from a knowledge base first so the AI grounds its response in facts.',
    },
    example: { bn: 'প্রতিষ্ঠানের নীতিমালা পিডিএফ থেকে সরাসরি পৃষ্ঠা নম্বরসহ উত্তর দেওয়া।', en: 'Answering policy questions directly from an organization’s handbook with citations.' },
    related_category_ids: ['cap-search-retrieval', 'cap-research-knowledge'],
  },
  {
    id: 'gl-multimodal',
    term_en: 'Multimodal AI',
    term_bn: 'মাল্টিমোডাল AI',
    category: 'Paradigms',
    definition: {
      bn: 'যে AI একই সাথে লেখা, ছবি, অডিও, ভিডিও ও কোড—একাধিক মাধ্যমের তথ্য বুঝে কাজ করতে পারে।',
      en: 'AI capable of understanding and reasoning across text, images, audio, and video simultaneously.',
    },
    example: { bn: 'একটি ডায়াগ্রামের ছবি আপলোড করে বাংলায় ব্যাখ্যা ও কোড চাওয়া।', en: 'Uploading a photo of a diagram and asking for an explanation and code.' },
    related_category_ids: ['cap-multimodal'],
  },
  {
    id: 'gl-hallucination',
    term_en: 'Hallucination',
    term_bn: 'হ্যালুসিনেশন (ভুল তথ্য তৈরি)',
    category: 'Safety',
    definition: {
      bn: 'যখন AI মডেল অজানা বিষয়েও অত্যন্ত আত্মবিশ্বাসের সাথে ভুল বা কাল্পনিক তথ্য, তারিখ বা উদ্ধৃতি তৈরি করে।',
      en: 'When a generative model produces plausible-sounding yet factually false statements or invented citations.',
    },
    example: { bn: 'অস্তিত্বহীন বই বা মামলার রেফারেন্স বানিয়ে লেখা—তাই তথ্য যাচাই সর্বদা জরুরি।', en: 'Inventing a non-existent research citation—making fact verification essential.' },
    related_category_ids: ['cap-security-governance', 'cap-research-knowledge'],
  },
  {
    id: 'gl-bias',
    term_en: 'AI Bias',
    term_bn: 'AI বায়াস (পক্ষপাত)',
    category: 'Safety',
    definition: {
      bn: 'প্রশিক্ষণ ডেটায় থাকা মানুষের ঐতিহাসিক বৈষম্য বা অসম্পূর্ণতার কারণে মডেলের উত্তরে অন্যায্য পক্ষপাত প্রকাশ পাওয়া।',
      en: 'Systematic unfairness in AI outputs caused by skewed, incomplete, or prejudiced training data.',
    },
    example: { bn: 'চাকরির নিয়োগ বা ঋণ মূল্যায়নে নির্দিষ্ট গোষ্ঠীর প্রতি অন্যায্য স্কোর দেওয়া।', en: 'Skewed scoring across demographic groups in hiring or lending models.' },
    related_category_ids: ['cap-security-governance', 'spec-hr'],
  },
];

export const GOAL_DISCOVERY_ITEMS: GoalSuggestion[] = [
  {
    id: 'goal-youtube-video',
    goal_bn: 'আমি একটি সিনেমার মতো বা YouTube ভিডিও বানাতে চাই',
    goal_en: 'I want to create a cinematic or YouTube video',
    keywords: ['ভিডিও', 'ইউটিউব', 'সিনেমা', 'video', 'youtube', 'film', 'shorts', 'reels', 'ক্লিপ'],
    summary: {
      bn: 'ভিডিও নির্মাণে স্ক্রিপ্ট, স্টোরিবোর্ড, ছবি, ভয়েসওভার, সাউন্ড ডিজাইন, ভিডিও জেনারেশন, এডিটিং ও থাম্বনেইল—সব ধাপ একসাথে কাজ করে।',
      en: 'End-to-end video creation unites scripting, visual assets, voiceover, sound design, video generation, editing, and thumbnails.',
    },
    recommended_category_ids: ['cap-text-language', 'cap-image-generation', 'cap-voice-speech', 'cap-audio-sound', 'cap-video-generation', 'cap-video-editing'],
    recommended_workflow_id: 'wf-youtube-video',
  },
  {
    id: 'goal-advertisement',
    goal_bn: 'আমি একটি বিজ্ঞাপন (Ad Campaign) তৈরি করতে চাই',
    goal_en: 'I want to create a high-impact advertisement',
    keywords: ['বিজ্ঞাপন', 'অ্যাড', 'প্রচার', 'মার্কেটিং', 'ad', 'advertisement', 'campaign', 'marketing', 'commercial'],
    summary: {
      bn: 'আকর্ষণীয় বিজ্ঞাপনের জন্য কপিরাইটিং, প্রোডাক্ট ফটোগ্রাফি, ব্র্যান্ড ডিজাইন, শর্ট ভিডিও ও অডিয়েন্স বিশ্লেষণ প্রয়োজন।',
      en: 'Effective ads combine persuasive copywriting, product visuals, brand layout, short-form video, and campaign analytics.',
    },
    recommended_category_ids: ['cap-text-language', 'cap-graphic-design', 'cap-photo-editing', 'cap-video-generation', 'ind-marketing'],
    recommended_workflow_id: 'wf-ad-campaign',
  },
  {
    id: 'goal-website',
    goal_bn: 'আমি একটি ওয়েবসাইট বা অ্যাপ বানাতে চাই',
    goal_en: 'I want to build a website or web app',
    keywords: ['ওয়েবসাইট', 'অ্যাপ', 'কোড', 'সফটওয়্যার', 'website', 'web', 'app', 'coding', 'portfolio', 'store'],
    summary: {
      bn: 'ওয়েবসাইট বা অ্যাপ তৈরিতে পরিকল্পনা, UI/UX ডিজাইন, AI কোডিং, কনটেন্ট লেখা ও নিরাপত্তা পরীক্ষা যুক্ত থাকে।',
      en: 'Building a web app combines product planning, visual design, AI coding, copywriting, and testing.',
    },
    recommended_category_ids: ['cap-coding', 'cap-graphic-design', 'cap-text-language', 'cap-reasoning', 'cc-web-interactive'],
    recommended_workflow_id: 'wf-website-build',
  },
  {
    id: 'goal-branding',
    goal_bn: 'আমি আমার ব্যবসার ব্র্যান্ডিং ও লোগো তৈরি করতে চাই',
    goal_en: 'I want to build my business branding and identity',
    keywords: ['ব্র্যান্ড', 'লোগো', 'ব্যবসা', 'পোস্টার', 'brand', 'branding', 'logo', 'business', 'identity'],
    summary: {
      bn: 'ব্র্যান্ডের নাম, গল্প, লোগো কনসেপ্ট, রঙের প্যালেট, প্রোডাক্ট ফটো এবং সোশ্যাল মিডিয়া টেমপ্লেট একসাথে সাজান।',
      en: 'Develop brand positioning, visual identity concepts, color systems, product imagery, and collateral.',
    },
    recommended_category_ids: ['cap-graphic-design', 'cap-image-generation', 'cap-photo-editing', 'cap-text-language', 'ind-business'],
    recommended_workflow_id: 'wf-business-branding',
  },
  {
    id: 'goal-online-course',
    goal_bn: 'আমি একটি অনলাইন কোর্স বা শিক্ষামূলক কনটেন্ট বানাতে চাই',
    goal_en: 'I want to create an online course or learning guide',
    keywords: ['কোর্স', 'শেখানো', 'শিক্ষা', 'পড়াশোনা', 'প্রেজেন্টেশন', 'course', 'teach', 'education', 'lesson', 'slides'],
    summary: {
      bn: 'কারিকুলাম ডিজাইন, সহজ পাঠ্যবস্তু, স্লাইড প্রেজেন্টেশন, পরিষ্কার ভয়েসওভার ও কুইজ তৈরির পূর্ণাঙ্গ পথ।',
      en: 'Plan curriculum outlines, clear lesson decks, crisp narration, visual explainers, and learner assessments.',
    },
    recommended_category_ids: ['cap-research-knowledge', 'cap-text-language', 'cap-voice-speech', 'cc-presentation-docs', 'ind-education'],
    recommended_workflow_id: 'wf-online-course',
  },
  {
    id: 'goal-research-data',
    goal_bn: 'আমি গবেষণা, ডেটা বিশ্লেষণ বা অফিসের কাজ অটোমেট করতে চাই',
    goal_en: 'I want to analyze data, research faster, or automate work',
    keywords: ['গবেষণা', 'ডেটা', 'অটোমেশন', 'অফিস', 'এক্সেল', 'research', 'data', 'automate', 'automation', 'excel', 'agent'],
    summary: {
      bn: 'নথি বিশ্লেষণ, ডেটা চার্ট তৈরি, পুনরাবৃত্ত কাজ অটোমেশন ও স্মার্ট সার্চ ব্যবহার করে সময় বাঁচান।',
      en: 'Combine grounded research, data analytics, semantic search, and workflow automation to work smarter.',
    },
    recommended_category_ids: ['cap-research-knowledge', 'cap-data-science', 'cap-automation', 'cap-search-retrieval', 'cap-agents'],
  },
];

export const LEARNING_PATH_STAGES: LearningPathStage[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    level: 'Beginner',
    title_bn: 'ধাপ ১: AI কী এবং কীভাবে কাজ করে',
    title_en: 'Stage 1: AI Foundations & Core Paradigms',
    description: {
      bn: 'AI-এর উপকারিতা, সীমাবদ্ধতা, মূল পরিভাষা (Prompt, LLM, Token, RAG) এবং Generative বনাম Predictive AI-এর পার্থক্য বুঝুন।',
      en: 'Understand what AI is, its benefits and risks, core glossary terms, and how major AI paradigms differ.',
    },
    focus_topics: [
      { bn: 'AI পরিচিতি ও প্রভাব', en: 'AI Overview & Impact' },
      { bn: 'AI Systems & Approaches', en: 'AI Systems & Approaches' },
      { bn: 'AI শব্দকোষ (Glossary)', en: 'AI Glossary' },
    ],
    recommended_ids: ['cap-text-language', 'cap-security-governance'],
    target_section: 'systems',
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    level: 'Beginner',
    title_bn: 'ধাপ ২: দৈনন্দিন টেক্সট, রিসার্চ ও ভিজ্যুয়াল দক্ষতা',
    title_en: 'Stage 2: Everyday Text, Research & Visual Skills',
    description: {
      bn: 'কার্যকর প্রম্পট লেখা, তথ্য যাচাই, ডকুমেন্ট সারাংশ, ইমেজ জেনারেশন ও ফটো এডিটিং হাতে-কলমে শিখুন।',
      en: 'Build daily fluency in prompt craft, citation-backed research, summarization, image creation, and editing.',
    },
    focus_topics: [
      { bn: 'AI Text & Prompt Engineering', en: 'AI Text & Prompt Engineering' },
      { bn: 'AI Research & Knowledge', en: 'AI Research & Knowledge' },
      { bn: 'AI Image & Graphic Design', en: 'AI Image & Graphic Design' },
    ],
    recommended_ids: ['cap-text-language', 'cap-research-knowledge', 'cap-image-generation', 'cap-graphic-design'],
    target_section: 'capabilities',
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    level: 'Intermediate',
    title_bn: 'ধাপ ৩: অডিও, ভিডিও ও কনটেন্ট ক্রিয়েশন পাইপলাইন',
    title_en: 'Stage 3: Audio, Video & Content Creation Tracks',
    description: {
      bn: 'ভয়েস, সাউন্ড ডিজাইন, মিউজিক, ভিডিও জেনারেশন ও এডিটিং আলাদাভাবে বুঝে একটি সম্পূর্ণ YouTube ভিডিও ওয়ার্কফ্লো অনুশীলন করুন।',
      en: 'Master voice, audio, music, video, and editing as distinct skills and unite them in full workflows.',
    },
    focus_topics: [
      { bn: 'AI Voice, Audio & Music', en: 'AI Voice, Audio & Music' },
      { bn: 'AI Video & Post-Production', en: 'AI Video & Post-Production' },
      { bn: 'YouTube ১৮-ধাপের ওয়ার্কফ্লো', en: '18-Step YouTube Workflow' },
    ],
    recommended_ids: ['cap-voice-speech', 'cap-audio-sound', 'cap-video-generation', 'cap-video-editing'],
    target_section: 'workflows',
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    level: 'Intermediate',
    title_bn: 'ধাপ ৪: কোডিং, ডেটা ও অটোমেশন',
    title_en: 'Stage 4: Coding, Data & Workflow Automation',
    description: {
      bn: 'ওয়েব অ্যাপ তৈরি, স্প্রেডশিট বিশ্লেষণ, নো-কোড অটোমেশন ও নিজস্ব পেশার ইন্ডাস্ট্রি প্রয়োগ শিখুন।',
      en: 'Apply AI to software building, data analytics, app automation, and your specific industry domain.',
    },
    focus_topics: [
      { bn: 'AI Coding & Software Dev', en: 'AI Coding & Software Dev' },
      { bn: 'AI Automation & Workflow', en: 'AI Automation & Workflow' },
      { bn: 'AI Data Science & Industries', en: 'AI Data Science & Industries' },
    ],
    recommended_ids: ['cap-coding', 'cap-automation', 'cap-data-science'],
    target_section: 'industries',
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    level: 'Advanced',
    title_bn: 'ধাপ ৫: এজেন্ট, 3D, রোবটিক্স ও দায়িত্বশীল গভর্ন্যান্স',
    title_en: 'Stage 5: Agents, Spatial/3D, Science & Governance',
    description: {
      bn: 'স্বয়ংক্রিয় AI এজেন্ট, RAG আর্কিটেকচার, ডিজিটাল টুইন, বিশেষায়িত বিজ্ঞান ক্ষেত্র ও নিরাপদ AI গভর্ন্যান্সে দক্ষতা অর্জন করুন।',
      en: 'Advance into autonomous agents, RAG pipelines, 3D/spatial systems, specialized science, and AI safety.',
    },
    focus_topics: [
      { bn: 'AI Agents & RAG Search', en: 'AI Agents & RAG Search' },
      { bn: 'AI 3D, Spatial & Robotics', en: 'AI 3D, Spatial & Robotics' },
      { bn: 'AI Security, Privacy & Ethics', en: 'AI Security, Privacy & Ethics' },
    ],
    recommended_ids: ['cap-agents', 'cap-search-retrieval', 'cap-3d-cgi', 'cap-security-governance'],
    target_section: 'specialized',
  },
];
