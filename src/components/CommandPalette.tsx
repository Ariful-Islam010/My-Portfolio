import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onOpenAi: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  isDark,
  onToggleTheme,
  onToggleLang,
  onOpenAi,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = [
    {
      label: lang === 'en' ? 'Go to About' : 'পরিচিতি সেকশন',
      group: 'Navigation',
      run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: lang === 'en' ? 'Go to Technical Skills' : 'টেকনিক্যাল স্কিলস',
      group: 'Navigation',
      run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: lang === 'en' ? 'Go to Featured Projects' : 'প্রজেক্টসমূহ',
      group: 'Navigation',
      run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: lang === 'en' ? 'Go to Honors & CP' : 'অর্জন ও প্রোগ্রামিং',
      group: 'Navigation',
      run: () => document.getElementById('honors')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: lang === 'en' ? 'Go to Education & References' : 'শিক্ষা ও রেফারেন্স',
      group: 'Navigation',
      run: () => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: lang === 'en' ? 'Go to Contact' : 'যোগাযোগ',
      group: 'Navigation',
      run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
    },
    ...PROJECTS.map((p) => ({
      label: `Project: ${p.title} (${p.year}) — GitHub`,
      group: 'Projects',
      run: () => window.open(p.githubUrl, '_blank', 'noopener,noreferrer'),
    })),
    {
      label: 'Open GitHub Profile (@Ariful-Islam010)',
      group: 'Links',
      icon: Github,
      run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      label: 'Open LinkedIn Profile',
      group: 'Links',
      icon: Linkedin,
      run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      label: 'Download CV (Ariful_Islam_CV.pdf)',
      group: 'Actions',
      icon: Download,
      run: () => {
        const a = document.createElement('a');
        a.href = PROFILE.cvUrl;
        a.download = 'Ariful_Islam_CV.pdf';
        a.click();
      },
    },
    {
      label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      group: 'Preferences',
      icon: isDark ? Sun : Moon,
      run: onToggleTheme,
    },
    {
      label: lang === 'en' ? 'Switch Language to বাংলা' : 'Switch Language to English',
      group: 'Preferences',
      run: onToggleLang,
    },
    {
      label: 'Ask my AI Assistant',
      group: 'Actions',
      icon: Sparkles,
      run: onOpenAi,
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase().trim())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0e111a]/95 text-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-orange-500" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Type a command, project, or section...'
                    : 'কমান্ড, প্রজেক্ট বা সেকশন লিখুন...'
                }
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onClose();
                      item.run();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-200 transition hover:bg-orange-500/15 hover:text-orange-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <ArrowRight className="h-3.5 w-3.5 text-orange-500" />
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
