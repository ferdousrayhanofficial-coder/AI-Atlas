import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Bot,
  Loader2,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  User,
  X,
} from 'lucide-react';
import type { Language } from '../data/types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface AiChatDrawerProps {
  lang: Language;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  contextTopic: string | null;
  onClearContext: () => void;
}

const STARTER_QUESTIONS = {
  bn: [
    'Google Flow (Omni 1.2 Flash) আর Higgsfield দিয়ে কীভাবে ভাইরাল AI ভিডিও বানাবো?',
    'Claude AI-তে ElevenLabs MCP কানেক্ট করে সাউন্ড ডিজাইন কীভাবে করবো?',
    'ChatGPT, Gemini আর Claude—কোনটা কোন কাজে সবচেয়ে ভালো?',
    'Suno AI আর CapCut দিয়ে ৬০ সেকেন্ডের রিলস বানানোর ধাপ কী?',
  ],
  en: [
    'How do I make viral AI videos with Google Flow (Omni 1.2 Flash) & Higgsfield?',
    'How do I connect ElevenLabs MCP to Claude for SFX & voiceover?',
    'ChatGPT vs Gemini vs Claude — which one is best for what?',
    'What is the best 8-step AI video generation workflow?',
  ],
};

export function AiChatDrawer({
  lang,
  isOpen,
  onOpen,
  onClose,
  contextTopic,
  onClearContext,
}: AiChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setStreamingId(null);
  };

  const sendMessage = async (textOverride?: string, isRetry = false) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    const priorMessages = isRetry ? messages.slice(0, -1) : messages;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextMessages = isRetry ? messages : [...messages, userMsg];
    if (!isRetry) {
      setMessages(nextMessages);
      setInput('');
    }
    setErrorMsg(null);
    setLastFailedPrompt(null);
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const assistantId = `a-${Date.now()}`;
    let assistantCreated = false;

    const appendDelta = (delta: string) => {
      if (!delta) return;
      if (!assistantCreated) {
        assistantCreated = true;
        setStreamingId(assistantId);
        setMessages((prev) => [
          ...prev,
          { id: assistantId, role: 'assistant', content: delta },
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: m.content + delta } : m
          )
        );
      }
    };

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          history: priorMessages.map((m) => ({
            role: m.role === 'user' ? 'user' : 'model',
            text: m.content,
          })),
          language: lang,
          contextTopic: contextTopic || undefined,
          stream: true,
        }),
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const serverError =
          typeof data?.error === 'string' && data.error.trim().length > 0
            ? data.error
            : lang === 'bn'
            ? 'এই মুহূর্তে AI গাইড থেকে উত্তর পাওয়া যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
            : 'Unable to get a response from the AI Guide right now. Please try again.';
        setErrorMsg(serverError);
        setLastFailedPrompt(trimmed);
        return;
      }

      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const jsonStr = line.slice(5).trim();
            if (!jsonStr) continue;
            try {
              const evt = JSON.parse(jsonStr) as {
                delta?: string;
                done?: boolean;
                error?: string;
              };
              if (evt.delta) {
                appendDelta(evt.delta);
              }
              if (evt.error) {
                setErrorMsg(evt.error);
                setLastFailedPrompt(trimmed);
              }
            } catch {
              // Ignore malformed partial chunk
            }
          }
        }

        if (!assistantCreated && !errorMsg) {
          setErrorMsg(
            lang === 'bn'
              ? 'উত্তর পাওয়া যায়নি। অনুগ্রহ করে প্রশ্নটি আরেকটু স্পষ্ট করে লিখুন।'
              : 'No response generated. Please try rephrasing your question.'
          );
          setLastFailedPrompt(trimmed);
        }
        return;
      }

      // JSON fallback if stream wasn't returned
      const data = await response.json().catch(() => ({}));
      const replyText =
        typeof data?.reply === 'string' && data.reply.trim().length > 0
          ? data.reply
          : lang === 'bn'
          ? 'উত্তর পাওয়া যায়নি। অনুগ্রহ করে প্রশ্নটি আরেকটু স্পষ্ট করে লিখুন।'
          : 'No response generated. Please try rephrasing your question.';
      appendDelta(replyText);
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        return;
      }
      setErrorMsg(
        lang === 'bn'
          ? 'সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। ইন্টারনেট বা সার্ভার অবস্থা যাচাই করে পুনরায় চেষ্টা করুন।'
          : 'Could not reach the chat server. Please check your connection and try again.'
      );
      setLastFailedPrompt(trimmed);
    } finally {
      abortRef.current = null;
      setLoading(false);
      setStreamingId(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <>
      {/* Smooth Floating Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onClick={onOpen}
            title={lang === 'bn' ? 'AI গাইড চ্যাটবট খুলুন' : 'Open AI Guide Chatbot'}
            aria-label={lang === 'bn' ? 'AI গাইড চ্যাটবট খুলুন' : 'Open AI Guide Chatbot'}
            className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#070A0D] border-2 border-amber-400 text-amber-400 shadow-xl shadow-black/40 flex items-center justify-center cursor-pointer"
          >
            <MessageSquare className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Smooth Slide-over Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'bn' ? 'Rayhan AI স্টুডিও গাইড' : 'Rayhan AI Studio Guide'}
            onClick={onClose}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="w-full max-w-md h-full bg-white dark:bg-[#0B1014] border-l border-stone-200 dark:border-white/15 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-4 py-3.5 border-b border-amber-500/25 flex items-center justify-between gap-2 bg-[#070A0D] text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-400 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-extrabold text-white truncate">
                      {lang === 'bn' ? 'Rayhan AI স্টুডিও গাইড' : 'Rayhan AI Studio Guide'}
                    </h2>
                    <p className="text-[11px] text-slate-300 truncate">
                      {lang === 'bn'
                        ? 'AI টুলস, ভিডিও জেনারেশন ও প্রম্পট নিয়ে প্রশ্ন করুন'
                        : 'Ask about AI tools, video creation, or prompts'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([]);
                        setErrorMsg(null);
                        setLastFailedPrompt(null);
                      }}
                      aria-label={lang === 'bn' ? 'চ্যাট রিসেট করুন' : 'Reset conversation'}
                      className="p-1.5 rounded-lg text-emerald-800/70 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 cursor-pointer"
                      title={lang === 'bn' ? 'নতুন চ্যাট' : 'New chat'}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={lang === 'bn' ? 'চ্যাটবট বন্ধ করুন' : 'Close chat'}
                    className="p-1.5 rounded-lg text-emerald-800/70 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Active Context Banner */}
              {contextTopic && (
                <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-900/10 dark:border-emerald-500/20 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#064E3B] dark:text-emerald-200 truncate">
                    <strong>{lang === 'bn' ? 'প্রসঙ্গ:' : 'Topic:'}</strong> {contextTopic}
                  </span>
                  <button
                    type="button"
                    onClick={onClearContext}
                    className="text-[#15803D] dark:text-emerald-400 hover:underline shrink-0 text-[11px] font-semibold cursor-pointer"
                  >
                    {lang === 'bn' ? 'মুছুন' : 'Clear'}
                  </button>
                </div>
              )}

              {/* Messages Area */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="space-y-4 py-2">
                    <div className="p-4 rounded-2xl bg-[#F3FAF5] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'bn'
                            ? 'স্বাগতম Rayhan AI Studio গাইডে!'
                            : 'Welcome to Rayhan AI Studio Guide!'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-emerald-950/75 dark:text-emerald-100/80 leading-relaxed">
                        {lang === 'bn'
                          ? 'বাংলা বা ইংরেজিতে যেকোনো প্রশ্ন করুন—কোন AI টুল সেরা, Google Flow/Higgsfield প্রম্পট, বা ভিডিও এডিটিং সব উত্তর পাবেন এখানেই।'
                          : 'Ask any question in Bangla or English about AI tools, Google Flow/Higgsfield prompts, or video workflows.'}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold text-emerald-900/60 dark:text-emerald-300/70 mb-2">
                        {lang === 'bn' ? 'শুরুর জন্য ক্লিক করুন:' : 'Try asking:'}
                      </p>
                      <div className="space-y-2">
                        {STARTER_QUESTIONS[lang].map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => sendMessage(q)}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium bg-white dark:bg-[#0B231B] border border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A] text-[#053B2C] dark:text-emerald-100 transition-colors cursor-pointer"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-2.5 ${
                      msg.role === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        msg.role === 'user'
                          ? 'bg-[#065F46] text-white'
                          : 'bg-emerald-100 dark:bg-emerald-900/60 text-[#065F46] dark:text-emerald-300'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <User className="w-3.5 h-3.5" />
                      ) : (
                        <Bot className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#065F46] text-white rounded-tr-sm'
                          : 'bg-[#F3FAF5] dark:bg-[#0C251D] text-[#053B2C] dark:text-emerald-50 border border-emerald-900/10 dark:border-emerald-500/20 rounded-tl-sm'
                      }`}
                    >
                      {msg.role === 'assistant'
                        ? (
                          <>
                            {msg.content.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
                              part.startsWith('**') && part.endsWith('**') ? (
                                <strong key={idx} className="font-bold text-[#043927] dark:text-emerald-300">
                                  {part.slice(2, -2)}
                                </strong>
                              ) : (
                                <span key={idx}>{part}</span>
                              )
                            )}
                            {streamingId === msg.id && (
                              <span
                                aria-hidden="true"
                                className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-amber-500 animate-pulse rounded-xs"
                              />
                            )}
                          </>
                        )
                        : msg.content}
                    </div>
                  </motion.div>
                ))}

                {loading && !streamingId && (
                  <div className="flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
                    <Loader2 className="w-4 h-4 animate-spin text-[#16A34A]" />
                    <span>{lang === 'bn' ? 'উত্তর আসছে...' : 'Generating fast reply...'}</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-500/35 text-xs text-amber-800 dark:text-amber-200 space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={() => sendMessage(lastFailedPrompt, true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700 cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>{lang === 'bn' ? 'আবার চেষ্টা করুন' : 'Retry'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSubmit}
                className="p-3.5 border-t border-emerald-900/10 dark:border-emerald-500/20 bg-[#F5FBF7] dark:bg-[#061611]"
              >
                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    data-testid="chat-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={loading}
                    aria-label={lang === 'bn' ? 'আপনার প্রশ্ন লিখুন' : 'Type your question'}
                    placeholder={
                      lang === 'bn'
                        ? 'AI সম্পর্কে যেকোনো প্রশ্ন লিখুন...'
                        : 'Ask any question about AI...'
                    }
                    className="flex-1 px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#0A221A] border border-emerald-900/15 dark:border-emerald-500/25 text-[#053B2C] dark:text-emerald-50 placeholder:text-emerald-900/45 focus:outline-none focus:border-[#16A34A] disabled:opacity-60"
                  />
                  {loading ? (
                    <button
                      type="button"
                      onClick={stopStreaming}
                      aria-label={lang === 'bn' ? 'থামান' : 'Stop generating'}
                      className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                    >
                      <Square className="w-4 h-4 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      data-testid="chat-send-btn"
                      disabled={!input.trim()}
                      aria-label={lang === 'bn' ? 'পাঠান' : 'Send message'}
                      className="p-2.5 rounded-xl bg-[#065F46] hover:bg-[#15803D] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
