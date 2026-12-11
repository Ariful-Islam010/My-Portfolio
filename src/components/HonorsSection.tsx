import { motion } from 'framer-motion';
import { Award, Code, ExternalLink, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, PROFILE, type Lang } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { soundEngine } from '../utils/sound';

interface HonorsSectionProps {
  lang: Lang;
}

export function HonorsSection({ lang }: HonorsSectionProps) {
  return (
    <section id="honors" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={lang === 'en' ? 'HONORS & CP' : 'অর্জন ও প্রোগ্রামিং'}
          title={
            lang === 'en'
              ? 'Honors & Competitive Programming'
              : 'অর্জন ও কম্পিটিটিভ প্রোগ্রামিং'
          }
          subtitle={
            lang === 'en'
              ? 'University programming contests, technical poster awards, and algorithmic problem solving'
              : 'বিশ্ববিদ্যালয় প্রোগ্রামিং কনটেস্ট, পোস্টার প্রেজেন্টেশন এবং অ্যালগরিদমিক প্রবলেম সলভিং'
          }
        />

        {/* 3 Achievement Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const isGold = item.variant === 'gold';
            const isSilver = item.variant === 'silver';

            const iconBox = isGold
              ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/25'
              : isSilver
                ? 'bg-gradient-to-br from-slate-300 to-slate-500 text-slate-900'
                : 'bg-gradient-to-br from-teal-400 to-emerald-500 text-slate-950';

            const badgeStyle = isGold
              ? 'border-amber-500/35 bg-amber-500/10 text-amber-500'
              : isSilver
                ? 'border-slate-400/35 bg-slate-400/10 text-slate-400'
                : 'border-teal-500/35 bg-teal-500/10 text-teal-400';

            const Icon = isGold ? Trophy : isSilver ? Medal : Award;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-3xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBox}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400">
                    {item.year}
                  </span>
                </div>

                <div className="mt-5">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${badgeStyle}`}
                  >
                    {lang === 'en' ? item.badge : item.badgeBn}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {lang === 'en' ? item.title : item.titleBn}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {lang === 'en' ? item.org : item.orgBn}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Competitive Programming Profiles */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <motion.a
            href={PROFILE.codeforcesUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => soundEngine.playClick()}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-orange-500">
                <Code className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-500">
                  CODEFORCES · @{PROFILE.codeforcesHandle}
                </p>
                <p className="font-display mt-0.5 text-xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.codeforcesSolved}{' '}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'problems solved' : 'টি সমস্যা সমাধান'}
                  </span>
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-slate-400" />
          </motion.a>

          <motion.a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => soundEngine.playClick()}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-400/30 bg-teal-500/10 text-teal-400">
                <Code className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-500 dark:text-teal-400">
                  LEETCODE · @{PROFILE.leetcodeHandle}
                </p>
                <p className="font-display mt-0.5 text-xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.leetcodeSolved}{' '}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {lang === 'en' ? 'problems solved' : 'টি সমস্যা সমাধান'}
                  </span>
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-slate-400" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
