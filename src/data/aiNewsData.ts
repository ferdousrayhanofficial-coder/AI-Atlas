import type { PdfGuideSlug } from './studioExpansionData';

export interface AiNewsFeedItem {
  id: string;
  title_bn: string;
  date_bn: string;
  summary_bn: string;
  pdfSlug?: PdfGuideSlug;
}

/**
 * AI খবর — সর্বাধুনিক খবর সবসময় উপরে রাখুন।
 * নতুন খবর যোগ করতে শুধু এই অ্যারের শুরুতে ১টা নতুন অবজেক্ট যোগ করলেই সাইটে স্বয়ংক্রিয়ভাবে দেখাবে।
 */
export const AI_NEWS_FEED: AiNewsFeedItem[] = [
  {
    id: 'ai-news-taaft-100-free-videos',
    title_bn: "দিনে ১০০টা ফ্রি AI ভিডিও — There's An AI For That-এর ফ্রি ভিডিও জেনারেটর",
    date_bn: '২৭ নভেম্বর ২০২৬',
    summary_bn:
      "There's An AI For That এখন প্রতিদিন ১০০টি পর্যন্ত ফ্রি AI ভিডিও তৈরির সুবিধা দিচ্ছে। কোনো পেইড সাবস্ক্রিপশন ছাড়াই শর্ট ক্লিপ ও আইডিয়া টেস্ট করার জন্য দারুণ সুযোগ।",
  },
  {
    id: 'ai-news-claude-desktop-free-api',
    title_bn: 'Claude ডেস্কটপ ফ্রিতে চালান — Developer Mode + Free LLM API',
    date_bn: '২৭ নভেম্বর ২০২৬',
    summary_bn:
      'মাসিক ডলার খরচ না করেই Claude Desktop-এ Developer Mode চালু করে Free LLM API যুক্ত করা যাচ্ছে। ধাপে ধাপে পুরো সেটআপ পদ্ধতি আমাদের ফ্রি PDF গাইডে দেওয়া আছে।',
    pdfSlug: 'free-claude',
  },
  {
    id: 'ai-news-google-flow-gemini-omni',
    title_bn: 'Google Flow-এর ভিডিও মডেল এখন Gemini Omni 1.2 Flash',
    date_bn: '৫ নভেম্বর ২০২৬',
    summary_bn:
      'Google Flow-এ পুরোনো Veo 3.1-এর জায়গায় এখন Gemini Omni 1.2 Flash মূল ভিডিও মডেল হিসেবে কাজ করছে। স্থির ছবি থেকে সিনেম্যাটিক ভিডিও বানানোর পুরো প্রসেস PDF গাইডে দেখুন।',
    pdfSlug: 'flow',
  },
];
