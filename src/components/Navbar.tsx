import { useState, useEffect } from 'react';
import {
  Command,
  Cpu,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROFILE, type Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  fxEnabled: boolean;
  onToggleFx: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenAi: () => void;
}

const NAV_ITEMS = [
  { id: 'about', en: 'About', bn: 'পরিচিতি' },
  { id: 'skills', en: 'Skills', bn: 'দক্ষতা' },
  { id: 'projects', en: 'Projects', bn: 'প্রজেক্ট' },
  { id: 'honors', en: 'Honors', bn: 'অর্জন' },
  { id: 'education', en: 'Education', bn: 'শিক্ষা' },
  { id: 'contact', en: 'Contact', bn: 'যোগাযোগ' },
];

export function Navbar({
  lang,
  onToggleLang,
  fxEnabled,
  onToggleFx,
  soundEnabled,
  onToggleSound,
  isDark,
  onToggleTheme,
  onOpenCommand,
  onOpenAi,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPercent(Math.min(100, (window.scrollY / maxScroll) * 100));

      const sections = ['hero', ...NAV_ITEMS.map((i) => i.id)];
      let current = 'hero';
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = sec;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    soundEngine.playClick();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top thin gradient scroll progress bar */}
      <div className="fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-teal-400 transition-[width] duration-150"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <header className="fixed left-0 right-0 top-4 z-40 px-3 sm:px-6">
        <nav className="glass-card mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2 shadow-lg shadow-black/20">
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-orange-500/35 bg-orange-500/10 font-display text-xs font-bold text-orange-500">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
              {PROFILE.shortName}
              <span className="text-orange-500">.</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition ${
                    isActive
                      ? 'bg-orange-500/15 text-orange-500 border border-orange-500/25'
                      : 'text-slate-600 hover:bg-black/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  {lang === 'en' ? item.en : item.bn}
                </a>
              );
            })}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-600 transition hover:bg-black/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-600 transition hover:bg-black/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              LinkedIn
            </a>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleLang();
              }}
              title="Switch Language (English / বাংলা)"
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-black/5 hover:text-orange-500 dark:text-slate-300 dark:hover:bg-white/10"
            >
              {lang === 'en' ? 'বাং' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleFx();
              }}
              title="Toggle 3D & Particle Background"
              className={`rounded-lg p-1.5 transition ${
                fxEnabled
                  ? 'border border-orange-500/35 bg-orange-500/15 text-orange-500'
                  : 'text-slate-500 hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/10'
              }`}
            >
              <Cpu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                onToggleSound();
              }}
              title="Toggle UI Sound Effects"
              className={`hidden rounded-lg p-1.5 transition sm:inline-flex ${
                soundEnabled
                  ? 'text-teal-400 bg-teal-500/10'
                  : 'text-slate-500 hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/10'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleTheme();
              }}
              title="Toggle Dark / Light Mode"
              className="rounded-lg p-1.5 text-slate-600 transition hover:bg-black/5 hover:text-orange-500 dark:text-slate-300 dark:hover:bg-white/10"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCommand();
              }}
              title="Command Palette (Ctrl + K)"
              className="hidden rounded-lg p-1.5 text-slate-600 transition hover:bg-black/5 hover:text-orange-500 dark:text-slate-300 dark:hover:bg-white/10 sm:inline-flex"
            >
              <Command className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                onOpenAi();
              }}
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-orange-500/25 transition hover:brightness-110 active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{lang === 'en' ? 'Ask my AI' : 'AI জিজ্ঞাসা'}</span>
              <span className="sm:hidden">AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle Menu"
              className="ml-1 inline-flex rounded-lg p-1.5 text-slate-700 dark:text-slate-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                    activeSection === item.id
                      ? 'bg-orange-500/15 text-orange-500'
                      : 'text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/5'
                  }`}
                >
                  {lang === 'en' ? item.en : item.bn}
                </a>
              ))}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
