import { motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Server,
  Smartphone,
} from 'lucide-react';
import { PROFILE, type Lang } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { soundEngine } from '../utils/sound';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const focusCards = [
    {
      icon: Smartphone,
      title: lang === 'en' ? 'Cross-Platform Mobile' : 'ক্রস-প্ল্যাটফর্ম মোবাইল',
      desc:
        lang === 'en'
          ? 'Clean-architecture Flutter apps using Dart, Riverpod state management, and responsive UI/UX.'
          : 'Dart, Riverpod এবং ক্লিন আর্কিটেকচারে ফ্লাটার মোবাইল অ্যাপ ডেভেলপমেন্ট।',
    },
    {
      icon: Server,
      title: lang === 'en' ? 'Backend & Cloud APIs' : 'ব্যাকএন্ড ও ক্লাউড API',
      desc:
        lang === 'en'
          ? 'REST APIs with Node.js (Express), NestJS, JWT auth, RBAC, Supabase RLS, Firebase, and PostgreSQL.'
          : 'Node.js, NestJS, JWT অথেনটিকেশন, Supabase RLS, Firebase ও PostgreSQL সিস্টেম।',
    },
    {
      icon: Code2,
      title: lang === 'en' ? 'Competitive Programming' : 'কম্পিটিটিভ প্রোগ্রামিং',
      desc:
        lang === 'en'
          ? '300+ algorithmic problems solved across Codeforces & LeetCode with strong DSA and OOP foundations.'
          : 'Codeforces ও LeetCode-এ ৩০০+ প্রবলেম সলভিং এবং শক্তিশালী DSA ও OOP দক্ষতা।',
    },
  ];

  const stats = [
    {
      value: '4',
      label: lang === 'en' ? 'CV FEATURED PROJECTS' : 'মূল প্রজেক্টসমূহ',
    },
    {
      value: '300+',
      label: lang === 'en' ? 'DSA PROBLEMS SOLVED' : 'প্রবলেম সলভড',
    },
    {
      value: PROFILE.cgpaDisplay,
      label: lang === 'en' ? 'CURRENT CGPA' : 'বর্তমান CGPA',
    },
    {
      value: '3',
      label: lang === 'en' ? 'CONTEST & POSTER AWARDS' : 'অর্জিত পুরস্কার',
    },
  ];

  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={lang === 'en' ? 'ABOUT' : 'পরিচিতি'}
          title={lang === 'en' ? 'About Me' : 'আমার সম্পর্কে'}
          subtitle={
            lang === 'en'
              ? 'Building reliable mobile and full-stack software with clean architecture and strong problem-solving fundamentals'
              : 'ক্লিন আর্কিটেকচার ও শক্তিশালী প্রবলেম-সলভিং দক্ষতায় নির্ভরযোগ্য মোবাইল এবং ফুল-স্ট্যাক সফটওয়্যার নির্মাণ'
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Bio & Focus */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-orange-500">
              — {lang === 'en' ? 'BIO & FOCUS' : 'সংক্ষিপ্ত পরিচিতি'}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15.5px]">
              {lang === 'en'
                ? `I am ${PROFILE.fullName}, a Software Engineering student at Noakhali Science and Technology University (NSTU) with a ${PROFILE.cgpaDisplay} CGPA. I specialize in building cross-platform Flutter applications paired with scalable Node.js, NestJS, Supabase, Firebase, and PostgreSQL backends.`
                : `আমি ${PROFILE.fullNameBn}, নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ের (NSTU) সফটওয়্যার ইঞ্জিনিয়ারিং বিভাগের শিক্ষার্থী (CGPA ${PROFILE.cgpaDisplay})। আমি Flutter দিয়ে ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপ এবং Node.js, NestJS, Supabase, Firebase ও PostgreSQL দিয়ে স্কেলেবল ব্যাকএন্ড তৈরি করি।`}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {focusCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-orange-500/40 dark:border-white/10 dark:bg-white/[0.025]"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-500">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-500 dark:text-teal-400">
                  {lang === 'en' ? 'QUICK FACTS' : 'সংক্ষিপ্ত তথ্য'}
                </p>
                <span className="rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                  IIT · NSTU
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <MapPin className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                    {PROFILE.location}
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <Mail className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                    {PROFILE.email}
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                    {PROFILE.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <GraduationCap className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                    Software Engineering, NSTU · CGPA {PROFILE.cgpaDisplay}
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <Briefcase className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                    Flutter · Node.js · Supabase · PostgreSQL
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playClick()}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-orange-500/40 hover:text-orange-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playClick()}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-orange-500/40 hover:text-orange-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                onClick={() => soundEngine.playClick()}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-teal-400/40 hover:text-teal-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
              >
                <Mail className="h-3.5 w-3.5" />
                Gmail
              </a>
            </div>
          </motion.div>
        </div>

        {/* 4 Stat Counters */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="glass-card glass-card-hover rounded-2xl px-6 py-6 text-center"
            >
              <p className="font-display text-3xl font-bold text-orange-500 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
