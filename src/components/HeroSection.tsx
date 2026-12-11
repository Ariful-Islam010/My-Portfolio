import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE, type Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface HeroSectionProps {
  lang: Lang;
  onOpenAi: () => void;
}

export function HeroSection({ lang, onOpenAi }: HeroSectionProps) {
  const roles = lang === 'en' ? PROFILE.roles : PROFILE.rolesBn;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setTypedText('');
    setIsDeleting(false);
    setRoleIndex(0);
  }, [lang]);

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Location & Status Pill */}
          <div className="glass-card mb-7 inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-orange-500" />
              {lang === 'en' ? PROFILE.locationShort : PROFILE.locationBn}
            </span>
            <span className="h-3 w-px bg-slate-300 dark:bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-teal-600 dark:text-teal-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
              </span>
              {lang === 'en' ? PROFILE.availability : PROFILE.availabilityBn}
            </span>
          </div>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">
            {lang === 'en' ? 'HI, I AM' : 'হ্যালো, আমি'}
          </p>

          <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-[56px] md:leading-[1.08]">
            {lang === 'en' ? PROFILE.fullName : PROFILE.fullNameBn}
            <span className="text-orange-500">.</span>
          </h1>

          {/* Typing Role Line */}
          <div className="mt-4 flex items-center gap-2.5 text-xl font-semibold sm:text-2xl">
            <Terminal className="h-5 w-5 shrink-0 text-teal-400" />
            <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-teal-400 bg-clip-text text-transparent">
              {typedText}
            </span>
            <span className="inline-block h-6 w-[2.5px] animate-pulse bg-orange-500" />
          </div>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {lang === 'en' ? PROFILE.summary : PROFILE.summaryBn}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                soundEngine.playClick();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              {lang === 'en' ? 'View Projects' : 'প্রজেক্ট দেখুন'}
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.cvUrl}
              download="Ariful_Islam_CV.pdf"
              onClick={() => soundEngine.playClick()}
              className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-orange-500/40 dark:text-slate-100"
            >
              <Download className="h-4 w-4 text-orange-500" />
              {lang === 'en' ? 'Download CV' : 'সিভি ডাউনলোড'}
            </a>

            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                onOpenAi();
              }}
              className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-400/50 dark:text-slate-100"
            >
              <Sparkles className="h-4 w-4 text-teal-400" />
              {lang === 'en' ? 'Ask my AI' : 'AI অ্যাসিস্ট্যান্ট'}
            </button>
          </div>

          {/* Social Quick Links */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="glass-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-orange-500/40 hover:text-orange-500 dark:text-slate-300"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="glass-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-orange-500/40 hover:text-orange-500 dark:text-slate-300"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => soundEngine.playClick()}
              className="glass-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-teal-400/40 hover:text-teal-400 dark:text-slate-300"
            >
              <Mail className="h-3.5 w-3.5" />
              Gmail
            </a>
          </div>
        </motion.div>

        {/* Right Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[380px]">
            {/* Ambient decorative glow behind card */}
            <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-orange-500/20 via-transparent to-teal-400/20 blur-2xl" />

            <div className="glass-card relative overflow-hidden rounded-[26px] p-2.5 shadow-2xl">
              <div className="relative aspect-[4/4.35] overflow-hidden rounded-[20px] bg-slate-900">
                <img
                  src={PROFILE.photoUrl}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
                />

                {/* Subtle dark vignette at bottom */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                {/* Floating Name & Stack Tag inside portrait */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-black/55 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Flutter · Full Stack · PostgreSQL
                    </p>
                  </div>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
