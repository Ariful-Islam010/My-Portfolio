import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { type Lang } from './data/portfolioData';
import { soundEngine } from './utils/sound';
import { SpaceBackground } from './components/SpaceBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HonorsSection } from './components/HonorsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { AskAiModal } from './components/AskAiModal';
import { SectionDots } from './components/SectionDots';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [isDark, setIsDark] = useState(true);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Sync sound engine state
  useEffect(() => {
    soundEngine.enabled = soundEnabled;
  }, [soundEnabled]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setAiOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SpaceBackground enabled={fxEnabled} isDark={isDark} />

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
        fxEnabled={fxEnabled}
        onToggleFx={() => setFxEnabled((f) => !f)}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          setSoundEnabled((s) => {
            const next = !s;
            soundEngine.enabled = next;
            if (next) soundEngine.playPop();
            return next;
          });
        }}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenAi={() => setAiOpen(true)}
      />

      <SectionDots />

      <main>
        <HeroSection lang={lang} onOpenAi={() => setAiOpen(true)} />
        <AboutSection lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection lang={lang} />
        <HonorsSection lang={lang} />
        <EducationSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />

      {/* Floating bottom-right Ask AI FAB */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playPop();
          setAiOpen(true);
        }}
        aria-label="Ask my AI"
        title="Ask my AI"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xl shadow-orange-500/35 transition hover:scale-105 hover:brightness-110 active:scale-95"
      >
        <Sparkles className="h-5 w-5" />
      </button>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        lang={lang}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
        onOpenAi={() => setAiOpen(true)}
      />

      <AskAiModal open={aiOpen} onClose={() => setAiOpen(false)} lang={lang} />
    </div>
  );
}

export default App;
