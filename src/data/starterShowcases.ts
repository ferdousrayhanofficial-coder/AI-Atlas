import type { ShowcaseItem } from '../utils/showcaseValidation';

export const STARTER_SHOWCASES: ShowcaseItem[] = [
  {
    id: 'dhaka-monsoon-cinema-flow',
    title: 'বৃষ্টির ঢাকা: Google Flow (Omni 1.2 Flash) + Higgsfield সিনেমাটিক শর্ট ফিল্ম',
    summary:
      'কোনো ক্যামেরা ছাড়াই মাত্র ৪টি ধাপে ফ্রি Google Flow, Higgsfield ক্যামেরা মোশন এবং Claude + ElevenLabs MCP সাউন্ড ডিজাইন দিয়ে তৈরি ৩০ সেকেন্ডের সিনেমাটিক রিলস।',
    category: 'video-generation',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: [
      'ChatGPT',
      'Claude AI',
      'Google Imagen',
      'Google Flow (Omni 1.2 Flash)',
      'Higgsfield AI',
      'ElevenLabs MCP',
      'Suno AI',
      'CapCut AI',
    ],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · স্টিল ফ্রেম (Google Imagen / Midjourney)',
        toolName: 'Google Imagen / Midjourney',
        toolUrl: 'https://labs.google/fx/tools/image-fx',
        promptText:
          'Cinematic 35mm film still of a vibrant colorful Dhaka rickshaw parked under a glowing emerald and amber neon tea stall during heavy monsoon rain at night, reflections on wet asphalt, warm steam rising from a clay tea cup, moody atmospheric fog, 9:16 vertical, photorealistic 8k.',
        usageGuide:
          'আগে Google ImageFX (ফ্রি) বা Midjourney-তে ৯:১৬ রেশিওতে ছবিটি তৈরি করে ডাউনলোড করুন। ছবিটি স্পষ্ট হলে ভিডিওর কোয়ালিটি ৩ গুণ ভালো আসবে।',
      },
      {
        stepLabel: 'ধাপ ২ · ওপেনিং হুক মোশন (Higgsfield AI)',
        toolName: 'Higgsfield AI',
        toolUrl: 'https://higgsfield.ai',
        promptText:
          'Slow dramatic push-in camera gliding past falling raindrops toward the glowing clay teacup, warm neon reflections shimmering on wet metal, realistic monsoon rain streaks, zero morphing, 24fps film motion.',
        usageGuide:
          'Higgsfield-এ স্টিল ছবিটি আপলোড করে "Slow Dolly In" বা "Crash Zoom" প্রিসেট সিলেক্ট করুন এবং প্রথম ৩ সেকেন্ডের হুক হিসেবে ব্যবহার করুন।',
      },
      {
        stepLabel: 'ধাপ ৩ · ধারাবাহিক দৃশ্য (Google Flow — Omni 1.2 Flash)',
        toolName: 'Google Flow (Omni 1.2 Flash)',
        toolUrl: 'https://labs.google/fx/tools/flow',
        promptText:
          'Continuing the rainy Dhaka night street scene, camera gently pans right revealing glowing raindrops splashing on puddles and distant blurred city traffic lights, cozy cinematic atmosphere, natural rain ambience sound.',
        usageGuide:
          'Google Flow-এ "Frames to Video" দিয়ে Omni 1.2 Flash / Veo মডেলে পরের দুটি ক্লিপ জেনারেট করুন—এতে ফ্রিতেই অরিজিনাল বৃষ্টির শব্দসহ শট পাবেন।',
      },
      {
        stepLabel: 'ধাপ ৪ · সাউন্ড ডিজাইন ও BGM (Claude MCP + Suno AI)',
        toolName: 'Suno AI & ElevenLabs',
        toolUrl: 'https://suno.com',
        promptText:
          'Emotional lo-fi cinematic Bengal monsoon underscore, warm felt piano, gentle acoustic guitar harmonics, soft atmospheric cello pad, nostalgic mood, instrumental only, 84 BPM.',
        usageGuide:
          'Suno-তে Instrumental অন করে BGM নিন, আর Claude-এর ElevenLabs MCP কানেক্টরে স্ক্রিপ্ট দিয়ে বৃষ্টির অ্যাম্বিয়েন্স ও ট্রানজিশন Whoosh SFX তৈরি করে CapCut-এ -20dB-তে মিক্স করুন।',
      },
    ],
    researchNotes:
      'রিসার্চ নোট: ১) রাতের বৃষ্টির শটে "wet asphalt reflections + warm amber rim light" লিখলে AI-এর প্লাস্টিক লুক একদম চলে যায়। ২) CapCut-এ সব ক্লিপের ওপর ১০% Film Grain দিলে Flow এবং Higgsfield-এর শটগুলোকে একদম এক ক্যামেরায় শুট করা মনে হয়।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763800000000,
    updatedAtMs: 1763800000000,
    isStarterDemo: true,
  },
  {
    id: 'viral-bangla-explainer-blueprint',
    title: '৬০ সেকেন্ডের ভাইরাল বাংলা ইনফরমেটিভ রিলস: পূর্ণাঙ্গ প্রম্পট চেইন',
    summary:
      'ChatGPT আইডিয়া → NotebookLM রিসার্চ → Claude স্ক্রিপ্ট → ElevenLabs ভয়েস → CapCut অটো-ক্যাপশন—পুরো ফর্মুলা এক জায়গায়।',
    category: 'viral-reels',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['ChatGPT', 'NotebookLM', 'Claude AI', 'ElevenLabs', 'Google Flow', 'CapCut AI'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · ভাইরাল হুক ও টপিক (ChatGPT)',
        toolName: 'ChatGPT',
        toolUrl: 'https://chatgpt.com',
        promptText:
          'আমি একটি ৬০ সেকেন্ডের বাংলা ফেসবুক রিলস বানাতে চাই। টপিক: "[আপনার টপিক]"। প্রথম ৩ সেকেন্ডে দর্শকের স্ক্রল থামানোর মতো ৫টি তীক্ষ্ণ বাংলা হুক দাও যাতে কোনো ক্লিশে কথা না থাকে।',
        usageGuide: 'সেরা হুকটি বেছে নিয়ে সেটিকে স্ক্রিপ্টের একদম প্রথম লাইন হিসেবে ফিক্স করুন।',
      },
      {
        stepLabel: 'ধাপ ২ · ফ্যাক্ট-চেকড রিসার্চ (NotebookLM)',
        toolName: 'Google NotebookLM',
        toolUrl: 'https://notebooklm.google.com',
        promptText:
          'আপলোড করা সোর্সগুলো থেকে সবচেয়ে চমকপ্রদ ৩টি তথ্য ও ১টি বাস্তব উদাহরণ সহজ বাংলায় বুলেট পয়েন্ট করে দাও, যেন ৬০ সেকেন্ডে বলা যায়।',
        usageGuide: 'টপিকের ৩–৫টি নির্ভরযোগ্য আর্টিকেল বা ইউটিউব লিংক NotebookLM-এ দিয়ে এই প্রম্পটটি চালান।',
      },
      {
        stepLabel: 'ধাপ ৩ · মানবিক স্ক্রিপ্ট + ভিজ্যুয়াল কিউ (Claude AI)',
        toolName: 'Claude AI',
        toolUrl: 'https://claude.ai',
        promptText:
          'এই হুক এবং রিসার্চ পয়েন্টগুলো দিয়ে ১৪০ শব্দের একটি প্রাণবন্ত বাংলা রিলস স্ক্রিপ্ট লেখো। শর্ত: মুখের কথার মতো স্বাভাবিক টোন, ছোট বাক্য, শেষে কমেন্ট করার একটি স্মার্ট কল-টু-অ্যাকশন (যেমন: "প্রম্পট চাইলে কমেন্টে AI লিখুন"), এবং প্রতি ৩ সেকেন্ডের জন্য ভিজ্যুয়াল শট আইডিয়া দাও।',
        usageGuide: 'Claude-এর দেওয়া স্ক্রিপ্টটি ElevenLabs-এ বসিয়ে ভয়েসওভার বের করুন এবং CapCut-এ এডিট করুন।',
      },
    ],
    researchNotes:
      'ফেসবুক গ্রোথ নোট: রিলসের শেষে "সম্পূর্ণ প্রম্পট লিংক কমেন্টে দেওয়া আছে" বললে কমেন্ট ও শেয়ার ৩ গুণ বাড়ে—আর এই পেজের সরাসরি লিংক কপি করে কমেন্টে পিন করে দিলেই সবাই সরাসরি প্রম্পটগুলো কপি করতে পারবে!',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763700000000,
    updatedAtMs: 1763700000000,
    isStarterDemo: true,
  },
  {
    id: 'luxury-product-ad-higgsfield',
    title: 'হাই-কনভার্টিং প্রোডাক্ট কমার্শিয়াল অ্যাড (Imagen + Higgsfield + Premiere Pro)',
    summary:
      'দামি স্টুডিও ছাড়াই যেকোনো প্রোডাক্টের জন্য হলিউড মানের স্লো-মোশন বিজ্ঞাপন ও সাউন্ড ডিজাইন বানানোর রেডিমেড প্রম্পট প্যাক।',
    category: 'cinematic-ad',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['Google Imagen', 'Higgsfield AI', 'ElevenLabs SFX', 'Suno AI', 'Premiere Pro AI'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · লাক্সারি প্রোডাক্ট স্টিল শট (Google Imagen / FLUX)',
        toolName: 'Google Imagen',
        toolUrl: 'https://labs.google/fx/tools/image-fx',
        promptText:
          'Commercial studio product photography of a sleek matte emerald-and-gold smartwatch resting on a wet volcanic rock, dramatic golden rim light, crisp water droplets suspended in air, dark gradient studio backdrop, 85mm macro lens, ultra-sharp 8k.',
        usageGuide: 'আপনার আসল প্রোডাক্টের রঙ ও ধরন অনুযায়ী ব্র্যাকেটের ভেতরের অংশ পরিবর্তন করে ছবি জেনারেট করুন।',
      },
      {
        stepLabel: 'ধাপ ২ · হাই-স্পিড ক্যামেরা অ্যানিমেশন (Higgsfield AI)',
        toolName: 'Higgsfield AI',
        toolUrl: 'https://higgsfield.ai',
        promptText:
          'Dynamic 360-degree macro orbit camera circling the smartwatch as golden light beams sweep across the metallic bezel, tiny water droplets gliding in ultra slow motion, luxury TV commercial look.',
        usageGuide: 'Higgsfield-এ "360 Orbit" বা "Crash Zoom" মোশন সিলেক্ট করে ২–৩টি অ্যাঙ্গেল নিন এবং Premiere Pro-তে বিট-সিঙ্ক করে কাটুন।',
      },
    ],
    researchNotes:
      'অ্যাড রিসার্চ নোট: প্রোডাক্ট অ্যাডের ক্ষেত্রে ৩টি ভিন্ন অ্যাঙ্গেল (Macro Detail -> 360 Hero Orbit -> Lifestyle Shot) মিলে ১২–১৫ সেকেন্ডের ভিডিও রাখলে ফেসবুক অ্যাডে সবচেয়ে বেশি CTR পাওয়া যায়।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763600000000,
    updatedAtMs: 1763600000000,
    isStarterDemo: true,
  },
  {
    id: 'faceless-youtube-starter',
    title: '৪. ফেসলেস YouTube চ্যানেল স্টার্টার (ChatGPT + Claude + ElevenLabs + Fliki)',
    summary:
      'ক্যামেরায় না এসেই বাংলাদেশের দর্শকদের জন্য ফেসলেস ইউটিউব চ্যানেলের নিশ বাছাই, ৮ মিনিটের স্ক্রিপ্ট এবং ভয়েস+ভিডিও বানানোর ৩-ধাপের ব্লুপ্রিন্ট।',
    category: 'viral-reels',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['ChatGPT', 'Claude AI', 'ElevenLabs', 'Fliki'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ (নিশ বাছাই) · ChatGPT',
        toolName: 'ChatGPT',
        toolUrl: 'https://chatgpt.com',
        promptText:
          'Give me 10 faceless YouTube channel niches for Bengali audience with low competition and high views. For each, tell me the video format and how it earns money.',
        usageGuide:
          'এই প্রম্পট দিয়ে ১০টি লো-কম্পিটিশন বাংলা ফেসলেস নিশ বের করে যেটাতে নিয়মিত ভিডিও বানানো সহজ সেটা বেছে নিন।',
      },
      {
        stepLabel: 'ধাপ ২ (৮ মিনিটের স্ক্রিপ্ট) · Claude AI',
        toolName: 'Claude AI',
        toolUrl: 'https://claude.ai',
        promptText:
          'Write an 8-minute faceless YouTube video script in simple Bengali about [topic]. Strong hook in first 5 seconds, 2 surprising facts in the middle, call to subscribe at the end.',
        usageGuide: '[topic]-এর জায়গায় আপনার নির্বাচিত বিষয় বসিয়ে স্বাভাবিক বাংলায় স্ক্রিপ্ট নিন।',
      },
      {
        stepLabel: 'ধাপ ৩ (ভয়েস + ভিডিও) · Fliki / ElevenLabs',
        toolName: 'Fliki',
        toolUrl: 'https://fliki.ai',
        promptText:
          'Turn this script into a video with AI voiceover and stock footage using Fliki.',
        usageGuide:
          'স্ক্রিপ্টটি Fliki-তে পেস্ট করে বাংলা ন্যাচারাল ভয়েস ও স্টক ক্লিপ সেট করেই প্রথম ফেসলেস ভিডিও এক্সপোর্ট করুন।',
      },
    ],
    researchNotes:
      'টিপস: সপ্তাহে নির্দিষ্ট ৩ দিন একই সময়ে ভিডিও শিডিউল করলে ইউটিউব অ্যালগরিদম নতুন ফেসলেস চ্যানেল দ্রুত রেকমেন্ড করে।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763500000000,
    updatedAtMs: 1763500000000,
    isStarterDemo: true,
  },
  {
    id: 'product-ad-3-versions',
    title: '৫. প্রোডাক্ট অ্যাডের ৩ ভার্সন — লাক্সারি, ফানি ও ইমোশনাল (Imagen + Higgsfield)',
    summary:
      'একই প্রোডাক্টের জন্য ৩ ধরনের অ্যাড স্টাইল (Luxury, Funny, Emotional) বানিয়ে কোন অ্যাডে সেলস বেশি আসে তা A/B টেস্ট করার রেডিমেড প্রম্পট প্যাক।',
    category: 'cinematic-ad',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['Google Imagen', 'Higgsfield AI'],
    prompts: [
      {
        stepLabel: 'ভার্সন ১ · লাক্সারি ভার্সন (Imagen + Higgsfield)',
        toolName: 'Higgsfield AI',
        toolUrl: 'https://higgsfield.ai',
        promptText:
          'Luxury commercial macro shot of [product] on wet black stone, golden rim light, slow 360 orbit camera, ultra-slow motion.',
        usageGuide: 'দামি বা প্রিমিয়াম প্রোডাক্টের (ঘড়ি, পারফিউম, গ্যাজেট) জন্য এই লাক্সারি শট ব্যবহার করুন।',
      },
      {
        stepLabel: 'ভার্সন ২ · ফানি ভার্সন (Higgsfield AI)',
        toolName: 'Higgsfield AI',
        toolUrl: 'https://higgsfield.ai',
        promptText:
          'Funny fast-paced commercial of [product] with surprising zoom-ins, playful text pops, energetic music.',
        usageGuide: 'রিলস বা টিকটকে দ্রুত স্ক্রল থামাতে Crash Zoom ও দ্রুত বিট-কাট ব্যবহার করুন।',
      },
      {
        stepLabel: 'ভার্সন ৩ · ইমোশনাল ভার্সন (Imagen + Higgsfield)',
        toolName: 'Google Imagen',
        toolUrl: 'https://labs.google/fx/tools/image-fx',
        promptText:
          "Emotional cinematic ad of [product], warm golden hour light, soft piano, a child's smile, slow dolly in.",
        usageGuide: 'পরিবার, গিফট বা লাইফস্টাইল প্রোডাক্টের জন্য এই ইমোশনাল স্টোরিটেলিং সবচেয়ে বেশি শেয়ার পায়।',
      },
    ],
    researchNotes:
      'টিপস: ফেসবুক অ্যাড চালানোর সময় একসাথে ৩ ভার্সন টেস্ট করলে সবচেয়ে কম খরচে কোন অ্যাড সেল আনছে তা সহজেই ধরা যায়।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763400000000,
    updatedAtMs: 1763400000000,
    isStarterDemo: true,
  },
  {
    id: 'islamic-motivational-short',
    title: '৬. ইসলামিক / মোটিভেশনাল শর্ট ভিডিও (Midjourney + Flow + Suno)',
    summary:
      'শান্ত ও হৃদয়ছোঁয়া 3D অ্যানিমেশন ভিজ্যুয়াল এবং স্নিগ্ধ নাশিদ-স্টাইল BGM দিয়ে ভাইরাল ইসলামিক ও মোটিভেশনাল শর্টস বানানোর প্রম্পট।',
    category: 'video-generation',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['Midjourney', 'Google Flow', 'Suno AI'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · ভিজ্যুয়াল ও ভিডিও প্রম্পট (Midjourney + Flow)',
        toolName: 'Google Flow',
        toolUrl: 'https://labs.google/fx/tools/flow',
        promptText:
          'Peaceful 3D animation style, a young boy reading Quran by window light at dawn, soft golden rays, birds outside, calm and hopeful mood, gentle camera push-in.',
        usageGuide: 'আগে Midjourney-তে 9:16 ফ্রেম বানিয়ে Google Flow-এ আপলোড করলে মোশন আরও নিখুঁত ও শান্ত হবে।',
      },
      {
        stepLabel: 'ধাপ ২ · শান্ত BGM প্রম্পট (Suno AI)',
        toolName: 'Suno AI',
        toolUrl: 'https://suno.com',
        promptText:
          'Calm Islamic nasheed-style instrumental, soft vocals, peaceful oud and gentle percussion, hopeful mood, 80 BPM.',
        usageGuide: 'Suno AI-তে BGM বানিয়ে CapCut-এ ভয়েসওভার বা বাংলা হাদিস/বাণী টেক্সটের নিচে -18dB-তে বসান।',
      },
    ],
    researchNotes:
      'টিপস: ভোরের আলো ও স্লো ক্যামেরা পুশ-ইন ভিডিওতে দর্শকের ওয়াচ-টাইম বাড়ায় — ক্যাপশন বড় ও স্পষ্ট বাংলা ফন্টে রাখুন।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763300000000,
    updatedAtMs: 1763300000000,
    isStarterDemo: true,
  },
  {
    id: 'news-explainer-60s-reels',
    title: '৭. ৬০ সেকেন্ডের নিউজ এক্সপ্লেইনার রিলস (ChatGPT + NotebookLM + ElevenLabs)',
    summary:
      'যেকোনো ট্রেন্ডিং খবরকে ৬০ সেকেন্ডের ঝকঝকে বাংলা রিলসে রূপান্তর করার স্ক্রিপ্ট ও CapCut ভিজ্যুয়াল আইডিয়া ব্লুপ্রিন্ট।',
    category: 'research-vault',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['ChatGPT', 'NotebookLM', 'ElevenLabs', 'CapCut'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · ৬০ সেকেন্ডের নিউজ স্ক্রিপ্ট (ChatGPT / NotebookLM)',
        toolName: 'NotebookLM',
        toolUrl: 'https://notebooklm.google.com',
        promptText:
          'এই খবরটা ৬০ সেকেন্ডের রিলসে বোঝাও — প্রথম ৩ সেকেন্ডে হুক, মাঝে ৩টি পয়েন্ট, শেষে প্রশ্ন।',
        usageGuide: 'খবরের মূল আর্টিকেল বা লিংক NotebookLM বা ChatGPT-তে দিয়ে এই বাংলা প্রম্পটটি চালান।',
      },
      {
        stepLabel: 'ধাপ ২ · CapCut ভিজ্যুয়াল আইডিয়া (ChatGPT)',
        toolName: 'ChatGPT',
        toolUrl: 'https://chatgpt.com',
        promptText:
          'এই স্ক্রিপ্টের জন্য ৩টি ভিজ্যুয়াল আইডিয়া দাও যা CapCut-এ বানানো যায়।',
        usageGuide: 'নিউজ স্ক্রিনশট, হাইলাইট বক্স ও ElevenLabs ভয়েস একসাথে CapCut-এ জুড়ে দিন।',
      },
    ],
    researchNotes:
      'টিপস: নিউজ রিলসের শেষে দর্শকের মতামত চেয়ে একটি সহজ প্রশ্ন রাখলে কমেন্ট সেকশন দ্রুত সক্রিয় হয়।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763200000000,
    updatedAtMs: 1763200000000,
    isStarterDemo: true,
  },
  {
    id: 'before-after-transformation',
    title: '৮. বিফোর-আফটার ট্রান্সফরমেশন ভিডিও (Imagen + Flow)',
    summary:
      'পুরোনো রুম বা স্পেস কীভাবে মুহূর্তেই আধুনিক ও উজ্জ্বল হয়ে ওঠে—স্প্লিট-স্ক্রিন ও স্মুথ মর্ফ ট্রানজিশনের দারুণ স্যাটিসফাইং ভিডিও প্রম্পট।',
    category: 'video-generation',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['Google Imagen', 'Google Flow'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · ৮ সেকেন্ডের ট্রান্সফরমেশন প্রম্পট (Imagen + Flow)',
        toolName: 'Google Flow',
        toolUrl: 'https://labs.google/fx/tools/flow',
        promptText:
          'Split-screen transformation video: left side dull old room, right side same room renovated and bright, smooth morph transition, satisfying before-after reveal, 8 seconds.',
        usageGuide: 'প্রথমে Imagen-এ পুরোনো ও নতুন রুমের ২টি ছবি বানিয়ে Flow-এর Frames to Video দিয়ে মর্ফ করলে রেজাল্ট সবচেয়ে বাস্তব হবে।',
      },
    ],
    researchNotes:
      'টিপস: রেনোভেশন, ফিটনেস বা ডিজাইন বিফোর-আফটার ভিডিও লুপ করে দিলে রিলসে দর্শক ২-৩ বার দেখে।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763100000000,
    updatedAtMs: 1763100000000,
    isStarterDemo: true,
  },
  {
    id: 'ai-avatar-news-presenter',
    title: '৯. AI অ্যাভাটার নিউজ প্রেজেন্টার (HeyGen + Claude)',
    summary:
      'ক্যামেরা বা স্টুডিও ছাড়াই প্রতিদিনের সেরা ৩টি AI নিউজ বাংলায় উপস্থাপন করার জন্য HeyGen অ্যাভাটার ও স্টুডিও সেটআপ প্রম্পট।',
    category: 'research-vault',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['HeyGen', 'Claude AI'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · স্টুডিও অ্যাভাটার ও ৬০ সেকেন্ডের নিউজ স্ক্রিপ্ট (HeyGen + Claude)',
        toolName: 'HeyGen',
        toolUrl: 'https://www.heygen.com',
        promptText:
          "Studio news presenter setup: clean soft key light, bookshelf background, natural speaking pace. Script: today's top 3 AI news in simple Bengali, 60 seconds.",
        usageGuide: 'Claude দিয়ে প্রতিদিনের ৩টি AI খবর ৬০ সেকেন্ডের সহজ বাংলায় সাজিয়ে HeyGen অ্যাভাটারে পেস্ট করুন।',
      },
    ],
    researchNotes:
      'টিপস: প্রতিদিন বা সপ্তাহে ৩ দিন একই অ্যাভাটার ও একই স্টুডিও ব্যাকগ্রাউন্ড রাখলে ব্র্যান্ড পরিচিতি দ্রুত তৈরি হয়।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1763000000000,
    updatedAtMs: 1763000000000,
    isStarterDemo: true,
  },
  {
    id: 'viral-meme-funny-reels',
    title: '১০. ভাইরাল মিম / ফানি রিলস (ChatGPT + CapCut)',
    summary:
      'অফিসের কাজ আর AI নিয়ে মজার ১০টি বাংলা মিম আইডিয়া, ৩ সেকেন্ডের হুক টেক্সট এবং পাঞ্চলাইন বানানোর দ্রুত প্রম্পট।',
    category: 'viral-reels',
    videoUrl: '',
    thumbnailUrl: '',
    toolsUsed: ['ChatGPT', 'CapCut'],
    prompts: [
      {
        stepLabel: 'ধাপ ১ · ১০টি ফানি বাংলা মিম আইডিয়া (ChatGPT + CapCut)',
        toolName: 'ChatGPT',
        toolUrl: 'https://chatgpt.com',
        promptText:
          'Give me 10 funny Bengali meme ideas about AI replacing office work. Each with a 3-second hook text and a punchline.',
        usageGuide: 'সেরা মিম আইডিয়াগুলো CapCut-এর ট্রেন্ডিং টেমপ্লেট ও ফানি সাউন্ড ইফেক্ট দিয়ে ৭–১২ সেকেন্ডের রিলস বানান।',
      },
    ],
    researchNotes:
      'টিপস: ৭ থেকে ১০ সেকেন্ডের শর্ট মিম রিলস সবচেয়ে বেশি বন্ধুদের সাথে শেয়ার হয় এবং পেজের অর্গানিক রিচ বাড়ায়।',
    isPublished: true,
    authorId: 'starter-rayhan',
    authorName: 'Rayhan AI Studio',
    createdAtMs: 1762900000000,
    updatedAtMs: 1762900000000,
    isStarterDemo: true,
  },
];
