import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Mail, UserCheck } from 'lucide-react';
import { COURSEWORK, PROFILE, REFERENCES, type Lang } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface EducationSectionProps {
  lang: Lang;
}

export function EducationSection({ lang }: EducationSectionProps) {
  const cgpaRatio = PROFILE.cgpa / 4.0;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - cgpaRatio);

  return (
    <section id="education" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={lang === 'en' ? 'EDUCATION' : 'শিক্ষাগত যোগ্যতা'}
          title={lang === 'en' ? 'Education' : 'শিক্ষা ও রেফারেন্স'}
          subtitle={
            lang === 'en'
              ? 'Academic foundation, CGPA standing, core coursework, and faculty references'
              : 'একাডেমিক ভিত্তি, CGPA অবস্থান, মূল কোর্সওয়ার্ক এবং শিক্ষক রেফারেন্স'
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                    {PROFILE.period}
                  </span>
                  <h3 className="font-display mt-2.5 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {lang === 'en' ? PROFILE.degree : PROFILE.degreeBn}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {lang === 'en' ? PROFILE.institution : PROFILE.institutionBn}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {PROFILE.universityLocation}
                  </p>
                </div>
              </div>

              {/* Radial CGPA Ring */}
              <div className="flex items-center gap-4 self-start rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                    <defs>
                      <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#14b8a6" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      className="text-slate-200 dark:text-white/10"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r={radius}
                      fill="none"
                      stroke="url(#cgpaGrad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: dashOffset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="font-display text-sm font-bold text-orange-500">
                      {PROFILE.cgpaDisplay}
                    </p>
                    <p className="font-mono text-[9px] text-slate-500 dark:text-slate-400">
                      / 4.00
                    </p>
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-500">
                    CGPA
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {PROFILE.cgpaDisplay}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'Academic Standing' : 'একাডেমিক অবস্থান'}
                  </p>
                </div>
              </div>
            </div>

            {/* Coursework */}
            <div className="mt-7 border-t border-slate-200/70 pt-6 dark:border-white/10">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-orange-500" />
                {lang === 'en' ? 'RELEVANT COURSEWORK' : 'সংশ্লিষ্ট কোর্সসমূহ'}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {COURSEWORK.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Languages & Institution Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-500 dark:text-teal-400">
                {lang === 'en' ? 'LANGUAGES' : 'ভাষা দক্ষতা'}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? 'Communication & technical collaboration'
                  : 'যোগাযোগ ও টিম কোলাবরেশন'}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm font-semibold">
                    <span className="text-slate-900 dark:text-white">
                      {lang === 'en' ? 'Bengali' : 'বাংলা'}
                    </span>
                    <span className="font-mono text-xs text-orange-500">
                      {lang === 'en' ? 'Native' : 'মাতৃভাষা'}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-teal-400"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm font-semibold">
                    <span className="text-slate-900 dark:text-white">
                      {lang === 'en' ? 'English' : 'ইংরেজি'}
                    </span>
                    <span className="font-mono text-xs text-orange-500">
                      {lang === 'en' ? 'Professional' : 'পেশাদার'}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '88%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-teal-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                {lang === 'en' ? 'INSTITUTION' : 'প্রতিষ্ঠান'}
              </p>
              <p className="font-display mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                {PROFILE.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-teal-600 dark:text-teal-400">
                CGPA {PROFILE.cgpaDisplay} / 4.00
              </p>
            </div>
          </motion.div>
        </div>

        {/* Academic References from CV */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {REFERENCES.map((ref, idx) => (
            <motion.div
              key={ref.email}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-400">
                  <UserCheck className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {lang === 'en' ? 'ACADEMIC REFERENCE' : 'একাডেমিক রেফারেন্স'}
                  </p>
                  <h4 className="font-display mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                    {ref.name}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {lang === 'en' ? ref.role : ref.roleBn} · {ref.dept}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${ref.email}`}
                title={`Email ${ref.name}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-orange-500/40 hover:text-orange-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
              >
                <Mail className="h-3.5 w-3.5 text-orange-500" />
                <span className="hidden sm:inline">{ref.email}</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
