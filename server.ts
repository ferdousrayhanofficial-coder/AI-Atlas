import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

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

function normalizeChatPayload(body: ChatRequestBody): {
  message: string;
  history: { role: 'user' | 'model'; parts: { text: string }[] }[];
} {
  // Format 1: { message, history }
  if (typeof body.message === 'string' && body.message.trim().length > 0) {
    const history = Array.isArray(body.history)
      ? body.history
          .slice(-10)
          .map((m) => ({
            role: (m?.role === 'user' ? 'user' : 'model') as 'user' | 'model',
            text: (typeof m?.text === 'string' ? m.text : typeof m?.content === 'string' ? m.content : '').trim(),
          }))
          .filter((m) => m.text.length > 0)
          .map((m) => ({ role: m.role, parts: [{ text: m.text }] }))
      : [];
    return { message: body.message.trim(), history };
  }

  // Format 2: { messages: [{ role: 'user' | 'assistant' | 'model', content | text }] }
  if (Array.isArray(body.messages) && body.messages.length > 0) {
    const cleaned = body.messages
      .slice(-12)
      .map((m) => ({
        role: (m?.role === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: (typeof m?.content === 'string' ? m.content : typeof m?.text === 'string' ? m.text : '').trim(),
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

function classifyGeminiError(err: unknown): { status: number; error: string; code: string } {
  const errorObj = err as { status?: number; message?: string };
  const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
  const errMsg = errorObj?.message || 'Unexpected AI service error';

  if (
    status === 401 ||
    status === 403 ||
    errMsg.includes('API_KEY_INVALID') ||
    errMsg.includes('PERMISSION_DENIED')
  ) {
    return {
      status: 403,
      error:
        'API কী যাচাই করা যায়নি। অনুগ্রহ করে Settings > Secrets প্যানেল পরীক্ষা করুন। (Invalid or unauthorized API key.)',
      code: 'API_KEY_INVALID',
    };
  }

  if (status === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      error:
        'এই মুহূর্তে অনেক বেশি অনুরোধ এসেছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন। (Rate limit reached.)',
      code: 'RATE_LIMITED',
    };
  }

  console.error('[Rayhan AI Studio /api/chat error]:', status, errMsg);
  return {
    status: status >= 400 && status < 600 ? status : 500,
    error: 'উত্তর তৈরি করতে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
    code: 'UPSTREAM_ERROR',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'rayhan-ai-studio',
      aiConfigured: Boolean(createGeminiClient()),
    });
  });

  app.post('/api/chat', async (req, res) => {
    const body = (req.body || {}) as ChatRequestBody;
    const { message, history } = normalizeChatPayload(body);

    if (!message) {
      res.status(400).json({ error: 'অনুগ্রহ করে একটি প্রশ্ন লিখুন / Please enter a message.' });
      return;
    }

    if (message.length > 4000) {
      res.status(400).json({ error: 'বার্তাটি অনেক বড়। অনুগ্রহ করে ৪০০০ অক্ষরের মধ্যে লিখুন।' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI গাইড বর্তমানে সংযুক্ত নয়। সার্ভারের Settings > Secrets প্যানেলে GEMINI_API_KEY কনফিগার করা হলে সরাসরি চ্যাট কাজ করবে। (Gemini API key is not configured on the server.)',
        code: 'API_KEY_MISSING',
      });
      return;
    }

    const lang = body.language === 'en' ? 'en' : 'bn';
    const topicContext = buildTopicContextText(body.contextTopic);
    const systemInstruction = buildStudioSystemInstruction(lang, topicContext);

    const contents = [
      ...history,
      { role: 'user' as const, parts: [{ text: message }] },
    ];

    const modelConfig = {
      systemInstruction,
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.LOW,
      },
    };

    // Fast SSE Streaming mode (first words appear in milliseconds)
    if (body.stream === true) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      let clientDisconnected = false;
      res.on('close', () => {
        if (!res.writableEnded) {
          clientDisconnected = true;
        }
      });

      const writeEvent = (payload: Record<string, unknown>) => {
        if (!clientDisconnected && !res.writableEnded) {
          res.write(`data: ${JSON.stringify(payload)}\n\n`);
        }
      };

      try {
        const stream = await ai.models.generateContentStream({
          model: 'gemini-4-hydrogen',
          contents,
          config: modelConfig,
        });

        let hasAnyText = false;
        for await (const chunk of stream) {
          if (clientDisconnected) break;
          const delta = chunk.text;
          if (delta) {
            hasAnyText = true;
            writeEvent({ delta });
          }
        }

        if (!hasAnyText && !clientDisconnected) {
          writeEvent({
            error: 'মডেল থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
          });
        } else {
          writeEvent({ done: true });
        }
      } catch (err: unknown) {
        const classified = classifyGeminiError(err);
        writeEvent({ error: classified.error, code: classified.code });
      } finally {
        if (!res.writableEnded) {
          res.end();
        }
      }
      return;
    }

    // Standard JSON mode fallback
    const callGemini = () =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: modelConfig,
      });

    try {
      let response;
      try {
        response = await callGemini();
      } catch (firstErr: unknown) {
        const firstStatus = (firstErr as { status?: number })?.status;
        if (!firstStatus || firstStatus >= 500) {
          response = await callGemini();
        } else {
          throw firstErr;
        }
      }

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'মডেল থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: classified.error,
        code: classified.code,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(
        express.static(distPath, {
          setHeaders: (res, filePath) => {
            if (
              filePath.endsWith('.html') ||
              filePath.endsWith('sw.js') ||
              filePath.endsWith('registerSW.js') ||
              filePath.endsWith('.webmanifest')
            ) {
              res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            }
          },
        })
      );
      app.get('*', (_req, res) => {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI ATLAS server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start AI ATLAS server:', err);
  process.exit(1);
});
