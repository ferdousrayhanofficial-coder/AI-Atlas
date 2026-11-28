import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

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
          .slice(-12)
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
      .slice(-14)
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
    return `\n\nThe student is currently exploring this topic on AI ATLAS: "${contextTopic.trim()}". Reference it naturally when helpful.`;
  }
  if (typeof contextTopic === 'object' && (contextTopic.titleEn || contextTopic.titleBn)) {
    return `\n\nThe student is currently viewing this AI ATLAS topic: "${contextTopic.titleBn || ''} (${contextTopic.titleEn || ''})" in division "${contextTopic.division || ''}". Summary: ${contextTopic.summary || ''}. Reference this naturally when relevant.`;
  }
  return '';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'ai-atlas',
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

    const systemInstruction = `You are the built-in AI Guide for "Rayhan AI Studio (রায়হান এআই স্টুডিও)", a vibrant AI Tools Directory, Complete AI Video Generation Course, and Creator Prompt Library built by Ferdous Rayhan (ফেরদৌস রায়হান).

Core guidelines:
- Answer clearly, warmly, accurately, and in a creator- & student-friendly tone.
- Default response language: ${lang === 'bn' ? 'Bangla (বাংলা), keeping essential AI tool names and technical terms in English alongside simple Bangla explanations' : 'Clear, accessible English'}. Match the user's language naturally.
- Recommend the right AI tool for any task:
  * Video Generation Pipeline: Idea/Hooks (ChatGPT) -> Deep Research (NotebookLM / Perplexity) -> Human Script (Claude AI) -> Voiceover (ElevenLabs) -> Keyframes (Google Imagen / Midjourney / FLUX) -> Video Generation (Google Flow free Omni 1.2 Flash / Veo, Higgsfield AI, Kling, Runway, Sora) -> Sound Design (Claude + ElevenLabs MCP Connector for SFX/BGM & Suno AI for BGM) -> Editing & Auto-Edit (Adobe Premiere Pro AI, CapCut AI, Gling AI, Descript, OpusClip, Submagic).
  * Other tasks: Marketing (Jasper, AdCreative, ManyChat), Files/Spreadsheets (Julius AI, ChatPDF, Rows), Design/Slides (Canva, Gamma, Napkin), Coding (Google AI Studio, Cursor, Bolt.new, GitHub Copilot).
- Be honest about AI limitations, copyright, and ethics.
- Keep answers well-structured, concise (110-250 words unless asked for a full script or prompt), and actionable with copyable prompt tips.${topicContext}`;

    const contents = [
      ...history,
      { role: 'user' as const, parts: [{ text: message }] },
    ];

    const callGemini = () =>
      ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents,
        config: {
          systemInstruction,
          maxOutputTokens: 600,
        },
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
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      const errMsg = errorObj?.message || 'Unexpected AI service error';

      if (
        status === 401 ||
        status === 403 ||
        errMsg.includes('API_KEY_INVALID') ||
        errMsg.includes('PERMISSION_DENIED')
      ) {
        res.status(403).json({
          error:
            'API কী যাচাই করা যায়নি। অনুগ্রহ করে Settings > Secrets প্যানেল পরীক্ষা করুন। (Invalid or unauthorized API key.)',
          code: 'API_KEY_INVALID',
        });
        return;
      }

      if (status === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'এই মুহূর্তে অনেক বেশি অনুরোধ এসেছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন। (Rate limit reached.)',
          code: 'RATE_LIMITED',
        });
        return;
      }

      console.error('[AI ATLAS /api/chat error]:', status, errMsg);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error:
          'উত্তর তৈরি করতে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
        code: 'UPSTREAM_ERROR',
        upstreamStatus: status,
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
