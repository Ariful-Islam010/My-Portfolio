import { motion } from 'framer-motion';
import { Code, Cpu, Database, Server, Smartphone, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type Lang, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface SkillsSectionProps {
  lang: Lang;
}

const ICON_MAP: Record<SkillCategory['icon'], typeof Code> = {
  smartphone: Smartphone,
  server: Server,
  database: Database,
  code: Code,
  wrench: Wrench,
  cpu: Cpu,
};

export function SkillsSection({ lang }: SkillsSectionProps) {
  const allSkills = SKILL_CATEGORIES.flatMap((c) => c.items);
  const row1 = allSkills.slice(0, Math.ceil(allSkills.length / 2));
  const row2 = allSkills.slice(Math.ceil(allSkills.length / 2));

  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={lang === 'en' ? 'SKILLS' : 'দক্ষতা'}
          title={lang === 'en' ? 'Technical Skills' : 'টেকনিক্যাল স্কিলস'}
          subtitle={
            lang === 'en'
              ? 'The languages, frameworks, databases, and engineering concepts I build with'
              : 'যে আধুনিক ল্যাঙ্গুয়েজ, ফ্রেমওয়ার্ক, ডাটাবেজ এবং ইঞ্জিনিয়ারিং কনসেপ্ট নিয়ে আমি কাজ করি'
          }
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = ICON_MAP[cat.icon];
            return (
              <motion.div
                key={cat.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-500">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {lang === 'en' ? cat.title : cat.titleBn}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                    {cat.num}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400 shadow-[0_0_6px_#14b8a6]" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dual Marquee Skill Ticker */}
        <div className="relative mt-10 space-y-3 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee-left gap-3">
            {[...row1, ...row1, ...row1].map((skill, i) => (
              <span
                key={`r1-${i}`}
                className="glass-card inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                {skill}
              </span>
            ))}
          </div>
          <div className="animate-marquee-right gap-3">
            {[...row2, ...row2, ...row2].map((skill, i) => (
              <span
                key={`r2-${i}`}
                className="glass-card inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
