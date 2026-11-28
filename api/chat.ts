import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface ChatHistoryMessage {
  role: 'user' | 'model' | 'assistant';
  text?: string;
  content?: string;
}

interface ChatRequestBody {
  message?: string;
  history?: ChatHistoryMessage[];
  messages?: ChatHistoryMessage[];
  language?: 'bn' | 'en';
  stream?: boolean;
  contextTopic?:
    | string
    | {
        titleBn?: string;
        titleEn?: string;
        division?: string;
        summary?: string;
      };
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env?.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

function normalizeChatPayload(body: ChatRequestBody): {
  message: string;
  history: { role: 'user' | 'model'; parts: { text: string }[] }[];
} {
  if (typeof body.message === 'string' && body.message.trim().length > 0) {
    const history = Array.isArray(body.history)
      ? body.history
          .slice(-10)
          .map((m) => ({
            role: (m?.role === 'user' ? 'user' : 'model') as 'user' | 'model',
            text: (
              typeof m?.text === 'string'
                ? m.text
                : typeof m?.content === 'string'
                ? m.content
                : ''
            ).trim(),
          }))
          .filter((m) => m.text.length > 0)
          .map((m) => ({ role: m.role, parts: [{ text: m.text }] }))
      : [];
    return { message: body.message.trim(), history };
  }

  if (Array.isArray(body.messages) && body.messages.length > 0) {
    const cleaned = body.messages
      .slice(-12)
      .map((m) => ({
        role: (m?.role === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: (
          typeof m?.content === 'string'
            ? m.content
            : typeof m?.text === 'string'
            ? m.text
            : ''
        ).trim(),
      }))
      .filter((m) => m.text.length > 0);

    const last = cleaned[cleaned.length - 1];
    if (last && last.role === 'user') {
      return {
        message: last.text,
        history: cleaned.slice(0, -1).map((m) => ({
          role: m.role,
          parts: [{ text: m.text }],
        })),
      };
    }
  }

  return { message: '', history: [] };
}

function buildTopicContextText(contextTopic: ChatRequestBody['contextTopic']): string {
  if (!contextTopic) return '';
  if (typeof contextTopic === 'string' && contextTopic.trim()) {
    return `\n\nCurrent page/topic context: "${contextTopic.trim()}". Reference it naturally when relevant.`;
  }
  if (typeof contextTopic === 'object' && (contextTopic.titleEn || contextTopic.titleBn)) {
    return `\n\nCurrent topic: "${contextTopic.titleBn || ''} (${contextTopic.titleEn || ''})" in division "${contextTopic.division || ''}". Summary: ${contextTopic.summary || ''}.`;
  }
  return '';
}

function buildStudioSystemInstruction(lang: 'bn' | 'en', topicContext: string): string {
  return `You are the fast, accurate built-in AI Guide for "Rayhan AI Studio (রায়হান এআই স্টুডিও)" — created by Ferdous Rayhan (ফেরদৌস রায়হান).

Strict accuracy & speed rules:
- Reply directly in ${lang === 'bn' ? 'clear, natural Bangla (keep official AI tool names and technical terms in English)' : 'clear, concise English'}. Match the user's language if they write in English or Bangla.
- Start directly with the answer—zero filler introductions. Use short bullet points and bold tool names (**Tool**) so the user gets an instant, accurate answer in 80-180 words (expand only when asked for a full script, code, or detailed prompt).
- Never invent fake URLs, fake features, or fake prices. If unsure about a real-time price or quota, state it honestly.

Rayhan AI Studio Verified Knowledge Base:
- Official 8-Step AI Video Pipeline: (1) Idea & Hooks: ChatGPT → (2) Deep Research: Google NotebookLM / Perplexity → (3) Natural Script: Claude AI → (4) Voiceover: ElevenLabs → (5) Storyboard/Keyframes: Google Imagen / Midjourney / FLUX / Ideogram → (6) Video Generation: Google Flow (Gemini Omni 1.2 Flash), Higgsfield AI, Kling 3.0, Runway Gen-4.5, Sora, Seedance 2.5, Wan 2.2/3.0, Hailuo, Vidu Q3 → (7) Sound Design & BGM: Claude + ElevenLabs MCP Connector & Suno AI → (8) Editing & Captions: Premiere Pro AI, CapCut AI, Gling AI, Descript, OpusClip, Submagic.
- Top Free AI Tools to start with $0: Hailuo (daily free credits), Kling 3.0 (daily free credits), Wan 2.2 (open-source, no watermark), Google Flow (Gemini Omni 1.2 Flash), Google NotebookLM, Google AI Studio, CapCut, ChatGPT/Gemini/Claude free tiers.
- Budget Multi-Model Hub: Vosu AI (starts from $1 pay-as-you-go for multiple image/video/audio models without monthly plans).
- Rayhan AI Studio Free PDF Guides (unlocked on homepage PDF Library):
  1) Claude-style Viral Motion with Gemini (keyword: MOTION)
  2) Offline Mobile AI with Google Gemma 4 (keyword: GEMMA4)
  3) Photo to Cinematic Video with Google Flow + Gemini Omni 1.2 Flash (keyword: FLOW)
  4) Free AI Avatar Videos with Google Vids (keyword: VIDS)
  5) Free Claude Desktop with Developer Mode + Free LLM API (keyword: CLAUDE)
- Other Categories: Chat/Scripting (ChatGPT, Claude, Gemini, DeepSeek, Perplexity, Grok), Coding (Google AI Studio, Cursor, Claude Code, Bolt.new, v0, GitHub Copilot), Design (Canva Magic, Gamma AI, Napkin AI, Framer AI, Recraft AI), Files/PDF (Julius AI, ChatPDF, Rows AI), Marketing (Jasper, AdCreative.ai, Predis.ai, ManyChat).${topicContext}`;
}

function jsonResponse(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: ChatRequestBody = {};
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const { message, history } = normalizeChatPayload(body);
  if (!message) {
    return jsonResponse({ error: 'অনুগ্রহ করে একটি প্রশ্ন লিখুন / Please enter a message.' }, 400);
  }
  if (message.length > 4000) {
    return jsonResponse({ error: 'বার্তাটি অনেক বড়। অনুগ্রহ করে ৪০০০ অক্ষরের মধ্যে লিখুন।' }, 400);
  }

  const ai = createGeminiClient();
  if (!ai) {
    return jsonResponse(
      {
        error:
          'AI গাইড বর্তমানে সংযুক্ত নয়। হোস্টিংয়ের Environment Variables-এ GEMINI_API_KEY যুক্ত করলে সরাসরি চ্যাট কাজ করবে।',
        code: 'API_KEY_MISSING',
      },
      503
    );
  }

  const lang = body.language === 'en' ? 'en' : 'bn';
  const topicContext = buildTopicContextText(body.contextTopic);
  const systemInstruction = buildStudioSystemInstruction(lang, topicContext);

  const contents = [...history, { role: 'user' as const, parts: [{ text: message }] }];
  const modelConfig = {
    systemInstruction,
    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
  };

  if (body.stream === true) {
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        const send = (payload: Record<string, unknown>) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
        };
        try {
          const stream = await ai.models.generateContentStream({
            model: 'gemini-4-hydrogen',
            contents,
            config: modelConfig,
          });
          let hasAnyText = false;
          for await (const chunk of stream) {
            const delta = chunk.text;
            if (delta) {
              hasAnyText = true;
              send({ delta });
            }
          }
          if (!hasAnyText) {
            send({ error: 'মডেল থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।' });
          } else {
            send({ done: true });
          }
        } catch {
          send({
            error: 'উত্তর তৈরি করতে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
            code: 'UPSTREAM_ERROR',
          });
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      },
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: modelConfig,
    });
    const replyText = response.text?.trim();
    if (!replyText) {
      return jsonResponse(
        { error: 'মডেল থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।' },
        502
      );
    }
    return jsonResponse({ reply: replyText }, 200);
  } catch {
    return jsonResponse(
      {
        error: 'উত্তর তৈরি করতে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
        code: 'UPSTREAM_ERROR',
      },
      500
    );
  }
}
