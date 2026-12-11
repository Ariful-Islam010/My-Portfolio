import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mb-12 flex flex-col items-center text-center"
    >
      <div className="glass-card mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-500">
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-[42px]">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
        {subtitle}
      </p>

      {/* Orange-diamond-teal divider */}
      <div className="mt-5 flex items-center gap-2">
        <span className="h-px w-14 bg-gradient-to-r from-transparent to-orange-500" />
        <span className="h-2 w-2 rotate-45 bg-teal-400 shadow-[0_0_10px_#14b8a6]" />
        <span className="h-px w-14 bg-gradient-to-l from-transparent to-teal-400" />
      </div>
    </motion.div>
  );
}
