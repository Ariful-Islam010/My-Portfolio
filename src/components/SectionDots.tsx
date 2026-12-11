import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'honors', label: 'Honors' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function SectionDots() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      let current = 'hero';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 240) {
          current = s.id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            title={s.label}
            aria-label={`Jump to ${s.label}`}
            className="group flex items-center justify-end gap-2"
          >
            <span className="pointer-events-none rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition group-hover:opacity-100">
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all ${
                isActive
                  ? 'h-3 w-3 bg-orange-500 ring-4 ring-orange-500/25'
                  : 'h-2 w-2 bg-slate-400/50 hover:bg-teal-400'
              }`}
            />
          </a>
        );
      })}
    </div>
  );
}
