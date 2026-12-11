import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, type Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const scrollTop = () => {
    soundEngine.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/70 bg-white/40 px-4 py-12 backdrop-blur-md dark:border-white/10 dark:bg-[#06080d]/80 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Left Brand */}
          <div className="md:col-span-5">
            <a href="#hero" className="font-display text-2xl font-bold text-orange-500">
              {PROFILE.shortName}
              <span className="text-teal-400">.</span>
            </a>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {lang === 'en'
                ? 'Flutter & Full-Stack Developer · NSTU · Bangladesh'
                : 'ফ্লাটার ও ফুল-স্ট্যাক ডেভেলপার · NSTU · বাংলাদেশ'}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="glass-card flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition hover:border-orange-500/40 hover:text-orange-500 dark:text-slate-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="glass-card flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition hover:border-orange-500/40 hover:text-orange-500 dark:text-slate-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Gmail"
                className="glass-card flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition hover:border-teal-400/40 hover:text-teal-400 dark:text-slate-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Center Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'NAVIGATION' : 'নেভিগেশন'}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              <a href="#about" className="text-slate-600 hover:text-orange-500 dark:text-slate-300">
                {lang === 'en' ? 'About' : 'পরিচিতি'}
              </a>
              <a href="#skills" className="text-slate-600 hover:text-orange-500 dark:text-slate-300">
                {lang === 'en' ? 'Skills' : 'দক্ষতা'}
              </a>
              <a href="#projects" className="text-slate-600 hover:text-orange-500 dark:text-slate-300">
                {lang === 'en' ? 'Projects' : 'প্রজেক্ট'}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-slate-600 hover:text-orange-500 dark:text-slate-300"
              >
                GitHub
              </a>
              <a href="#honors" className="text-slate-600 hover:text-orange-500 dark:text-slate-300">
                {lang === 'en' ? 'Honors' : 'অর্জন'}
              </a>
              <a href="#education" className="text-slate-600 hover:text-orange-500 dark:text-slate-300">
                {lang === 'en' ? 'Education' : 'শিক্ষা'}
              </a>
              <a href="#contact" className="text-slate-600 hover:text-orange-500 dark:text-slate-300">
                {lang === 'en' ? 'Contact' : 'যোগাযোগ'}
              </a>
            </div>
          </div>

          {/* Right Contact */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'CONTACT' : 'যোগাযোগ'}
            </p>
            <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p className="truncate">{PROFILE.email}</p>
              <p>{PROFILE.phone}</p>
              <p>{PROFILE.locationShort}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-6 dark:border-white/10 sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © 2026 {PROFILE.fullName} · Built with React, TypeScript, Tailwind CSS &amp; Three.js · Azure Ready
          </p>

          <button
            type="button"
            onClick={scrollTop}
            className="glass-card inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-500/40 hover:text-orange-500 dark:text-slate-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            {lang === 'en' ? 'Back to top' : 'উপরে যান'}
          </button>
        </div>
      </div>
    </footer>
  );
}
