import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, User, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type Lang,
} from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface AskAiModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

interface ChatMessage {
  role: 'ai' | 'user';
  text: string;
}

function generateAnswer(question: string, lang: Lang): string {
  const q = question.toLowerCase();

  if (q.includes('quitmate') || q.includes('tamak') || q.includes('habit')) {
    const p = PROJECTS[0];
    return lang === 'en'
      ? `QuitMate (2026) is Ariful's Habit Cessation & Tobacco Awareness App built with ${p.tech.join(', ')}. It features personalized quit plans, craving logs, SOS support, streak counters, savings calculator, milestone badges, and Express + PostgreSQL REST APIs with JWT auth.`
      : `QuitMate (২০২৬) হলো আরিফুলের হ্যাবিট সিজেশন ও তামাক সচেতনতা অ্যাপ (${p.tech.join(', ')})। এতে পার্সোনালাইজড কুইট প্ল্যান, ক্রেভিং লগ, SOS সাপোর্ট, স্ট্রিক কাউন্টার, সেভিংস ক্যালকুলেটর ও Express + PostgreSQL JWT REST API রয়েছে।`;
  }

  if (q.includes('bazario') || q.includes('ecommerce') || q.includes('marketplace')) {
    const p = PROJECTS[1];
    return lang === 'en'
      ? `Bazario (2026) is a Multi-Vendor E-Commerce & Marketplace App + Admin Dashboard built with ${p.tech.join(', ')}. It integrates Supabase auth, media storage, real-time order updates, Row-Level Security (RLS), product search, cart, and order tracking.`
      : `Bazario (২০২৬) হলো Flutter, Riverpod এবং Supabase দিয়ে তৈরি মাল্টি-ভেন্ডর মার্কেটপ্লেস অ্যাপ ও অ্যাডমিন ড্যাশবোর্ড। এতে রিয়েল-টাইম অর্ডার আপডেট, Row-Level Security (RLS), প্রোডাক্ট সার্চ ও চেকআউট রয়েছে।`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('প্রজেক্ট')) {
    return lang === 'en'
      ? `Ariful has 4 featured projects on his CV: 1) QuitMate (Flutter + Express + PostgreSQL), 2) Bazario (Flutter + Supabase + PostgreSQL), 3) Student Management System (PHP + MySQL CRUD), and 4) Sky Survivor (2D Java Swing/AWT Game). Click any project card to inspect details & GitHub links!`
      : `আরিফুলের সিভিতে ৪টি প্রজেক্ট রয়েছে: ১) QuitMate, ২) Bazario, ৩) Student Management System (PHP + MySQL), এবং ৪) Sky Survivor (2D Java Game)। যেকোনো কার্ডে ক্লিক করলেই GitHub লিংক ও বিস্তারিত দেখা যাবে!`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('flutter') || q.includes('দক্ষতা')) {
    return lang === 'en'
      ? `Core Stack: ${SKILL_CATEGORIES.map((c) => `${c.title} (${c.items.join(', ')})`).join(' | ')}.`
      : `মূল দক্ষতা: Flutter, Dart, Riverpod, Clean Architecture, Node.js (Express), NestJS, Supabase, Firebase, PostgreSQL, MySQL, Java, C++, Python, JavaScript ও PHP।`;
  }

  if (
    q.includes('education') ||
    q.includes('cgpa') ||
    q.includes('nstu') ||
    q.includes('শিক্ষা')
  ) {
    return lang === 'en'
      ? `Ariful is pursuing a ${PROFILE.degree} at ${PROFILE.institution} (${PROFILE.period}) with a CGPA of ${PROFILE.cgpaDisplay}/4.00.`
      : `আরিফুল নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ের (NSTU) IIT-তে সফটওয়্যার ইঞ্জিনিয়ারিংয়ে পড়াশোনা করছেন (${PROFILE.period}), বর্তমান CGPA ${PROFILE.cgpaDisplay}।`;
  }

  if (
    q.includes('contest') ||
    q.includes('codeforces') ||
    q.includes('leetcode') ||
    q.includes('award') ||
    q.includes('honor') ||
    q.includes('অর্জন')
  ) {
    return lang === 'en'
      ? `Competitive Programming: Codeforces (${PROFILE.codeforcesSolved} solved, @${PROFILE.codeforcesHandle}) & LeetCode (${PROFILE.leetcodeSolved} solved). Awards: ${ACHIEVEMENTS.map((a) => `${a.title} (${a.year})`).join('; ')}.`
      : `কম্পিটিটিভ প্রোগ্রামিং: Codeforces (২০০+ সমস্যা সমাধান) ও LeetCode (১০০+ সমস্যা সমাধান)। পুরস্কার: NSTU Intra University Programming Contest-এ ২য় রানার-আপ (২০২৫), SRS Poster Presentation-এ ২য় স্থান (২০২৪) ও EEE Day-তে ৫ম স্থান (২০২৪)।`;
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('hire') ||
    q.includes('যোগাযোগ')
  ) {
    return lang === 'en'
      ? `You can reach ${PROFILE.fullName} via Email (${PROFILE.email}), Phone (${PROFILE.phone}), GitHub (${PROFILE.githubHandle}), or LinkedIn. He is currently available for work!`
      : `যোগাযোগের জন্য ইমেইল: ${PROFILE.email}, ফোন: ${PROFILE.phone}, অথবা GitHub (@Ariful-Islam010) ব্যবহার করতে পারেন।`;
  }

  return lang === 'en'
    ? `${PROFILE.fullName} is a Software Engineering student at NSTU (CGPA ${PROFILE.cgpaDisplay}) specializing in Flutter, Dart, Node.js, NestJS, Supabase, Firebase, and PostgreSQL, with 300+ DSA problems solved. Ask me about his projects (QuitMate, Bazario), skills, awards, or contact info!`
    : `${PROFILE.fullNameBn} NSTU-এর সফটওয়্যার ইঞ্জিনিয়ারিং শিক্ষার্থী (CGPA ${PROFILE.cgpaDisplay})। তিনি Flutter, Node.js, NestJS, Supabase ও PostgreSQL নিয়ে কাজ করেন। প্রজেক্ট, স্কিলস, পুরস্কার বা যোগাযোগ সম্পর্কে যেকোনো প্রশ্ন করুন!`;
}

export function AskAiModal({ open, onClose, lang }: AskAiModalProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'ai',
      text:
        lang === 'en'
          ? "Hi! I'm Ariful's portfolio assistant. Ask me anything about his Flutter & Full-Stack projects, skills, competitive programming, CGPA, or how to contact him."
          : 'হ্যালো! আমি আরিফুলের পোর্টফোলিও অ্যাসিস্ট্যান্ট। তাঁর প্রজেক্ট, স্কিলস, কম্পিটিটিভ প্রোগ্রামিং, শিক্ষাগত যোগ্যতা বা যোগাযোগ সম্পর্কে জিজ্ঞাসা করুন।',
    },
  ]);

  const quickPrompts =
    lang === 'en'
      ? [
          'What projects are in his CV?',
          'Tell me about QuitMate & Bazario',
          'What is his tech stack?',
          'Awards & Competitive Programming?',
          'How can I contact Ariful?',
        ]
      : [
          'সিভিতে কী কী প্রজেক্ট আছে?',
          'QuitMate ও Bazario সম্পর্কে বলো',
          'টেকনিক্যাল স্কিলস কী কী?',
          'পুরস্কার ও প্রোগ্রামিং কনটেস্ট?',
          'যোগাযোগ করব কীভাবে?',
        ];

  const askQuestion = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    soundEngine.playPop();
    const reply = generateAnswer(trimmed, lang);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'ai', text: reply }]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[520px] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0d1018]/95 text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-orange-500/15 to-teal-500/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h4 className="font-display text-sm font-bold text-white">
                    {lang === 'en' ? "Ask Ariful's AI" : 'আরিফুলের AI অ্যাসিস্ট্যান্ট'}
                  </h4>
                  <p className="text-[11px] text-teal-400">
                    {lang === 'en' ? 'Instant CV & Project Guide' : 'তাৎক্ষণিক সিভি ও প্রজেক্ট গাইড'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 ${
                    m.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                      m.role === 'ai'
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-teal-500/20 text-teal-400'
                    }`}
                  >
                    {m.role === 'ai' ? (
                      <Bot className="h-3.5 w-3.5" />
                    ) : (
                      <User className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === 'ai'
                        ? 'border border-white/10 bg-white/[0.04] text-slate-200'
                        : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-2.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => askQuestion(prompt)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300 transition hover:border-orange-500/40 hover:text-orange-400"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === 'en' ? 'Ask about skills, projects, CGPA...' : 'যেকোনো প্রশ্ন লিখুন...'
                }
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white transition hover:brightness-110"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
