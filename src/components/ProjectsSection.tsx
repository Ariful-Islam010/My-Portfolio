import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, type Lang, type ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { soundEngine } from '../utils/sound';

interface ProjectsSectionProps {
  lang: Lang;
}

const CATEGORIES = [
  { id: 'All', en: 'All', bn: 'সবগুলো' },
  { id: 'Mobile + Backend', en: 'Mobile + Backend', bn: 'মোবাইল + ব্যাকএন্ড' },
  { id: 'Web · Full-Stack', en: 'Web · Full-Stack', bn: 'ওয়েব · ফুল-স্ট্যাক' },
  { id: 'Desktop · Game', en: 'Desktop · Game', bn: 'ডেস্কটপ · গেম' },
] as const;

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={lang === 'en' ? 'PROJECTS' : 'প্রজেক্টসমূহ'}
          title={lang === 'en' ? 'Featured Projects' : 'উল্লেখযোগ্য প্রজেক্ট'}
          subtitle={
            lang === 'en'
              ? 'Selected engineering projects from my CV — click any card to inspect full architecture and GitHub repository'
              : 'আমার সিভি থেকে বাছাইকৃত প্রজেক্ট — বিস্তারিত ও GitHub রিপোজিটরি দেখতে যেকোনো কার্ডে ক্লিক করুন'
          }
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveFilter(cat.id);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                    : 'glass-card text-slate-600 hover:border-orange-500/40 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {lang === 'en' ? cat.en : cat.bn}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  soundEngine.playPop();
                  setSelectedProject(project);
                }}
                className="glass-card glass-card-hover group flex cursor-pointer flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-orange-500">
                        {project.num}
                      </span>
                      <span className="text-slate-400 dark:text-slate-600">|</span>
                      <span className="rounded-md border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                        {lang === 'en' ? project.category : project.categoryBn}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.year}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 text-slate-500 transition group-hover:border-orange-500/50 group-hover:bg-orange-500/10 group-hover:text-orange-500 dark:border-white/10 dark:text-slate-400">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display mt-5 text-xl font-bold text-slate-900 transition group-hover:text-orange-500 dark:text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-teal-600 dark:text-teal-400 sm:text-sm">
                    {lang === 'en' ? project.subtitle : project.subtitleBn}
                  </p>

                  {/* Description */}
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'en' ? project.description : project.descriptionBn}
                  </p>
                </div>

                {/* Bottom Stack & GitHub CTA */}
                <div className="mt-6 border-t border-slate-200/70 pt-4 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-200/80 bg-slate-100/70 px-2 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'en' ? 'Click for details' : 'বিস্তারিত দেখতে ক্লিক করুন'}
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playClick();
                      }}
                      className="inline-flex items-center gap-1.5 font-semibold text-orange-500 hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0e111a]/95 p-6 text-white shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-orange-500">
                  {selectedProject.num}
                </span>
                <span className="rounded-md border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-teal-400">
                  {lang === 'en' ? selectedProject.category : selectedProject.categoryBn}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  · {selectedProject.year}
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-teal-400">
                {lang === 'en' ? selectedProject.subtitle : selectedProject.subtitleBn}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {lang === 'en' ? selectedProject.description : selectedProject.descriptionBn}
              </p>

              <div className="mt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-400">
                  {lang === 'en' ? 'KEY IMPLEMENTATIONS' : 'প্রধান ফিচারসমূহ'}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {(lang === 'en'
                    ? selectedProject.highlights
                    : selectedProject.highlightsBn
                  ).map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {lang === 'en' ? 'TECH STACK' : 'ব্যবহৃত প্রযুক্তি'}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10"
                >
                  {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110"
                >
                  <Github className="h-4 w-4" />
                  {lang === 'en' ? 'View Source on GitHub' : 'GitHub কোড দেখুন'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
