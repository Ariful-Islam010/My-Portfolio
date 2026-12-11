import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, type Lang } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { soundEngine } from '../utils/sound';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    soundEngine.playPop();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={lang === 'en' ? 'CONTACT' : 'যোগাযোগ'}
          title={lang === 'en' ? 'Get In Touch' : 'যোগাযোগ করুন'}
          subtitle={
            lang === 'en'
              ? 'Have a mobile or full-stack project in mind, collaboration idea, or opportunity? Drop a message.'
              : 'মোবাইল বা ফুল-স্ট্যাক প্রজেক্ট, কোলাবরেশন অথবা কাজের সুযোগ নিয়ে কথা বলতে বার্তা পাঠান।'
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'YOUR NAME' : 'আপনার নাম'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Your name' : 'আপনার নাম লিখুন'}
                  className="mt-2 w-full rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'YOUR EMAIL' : 'আপনার ইমেইল'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'en' ? 'your@email.com' : 'example@email.com'}
                  className="mt-2 w-full rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'YOUR MESSAGE' : 'আপনার বার্তা'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Tell me about your project or idea...'
                      : 'আপনার প্রজেক্ট বা আইডিয়া সম্পর্কে লিখুন...'
                  }
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110 active:scale-[0.99]"
              >
                <Send className="h-4 w-4" />
                {sent
                  ? lang === 'en'
                    ? 'Email client opened!'
                    : 'ইমেইল অ্যাপ ওপেন হয়েছে!'
                  : lang === 'en'
                    ? 'Send Message'
                    : 'বার্তা পাঠান'}
              </button>
            </div>
          </motion.form>

          {/* Direct Reach Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-500 dark:text-teal-400">
                {lang === 'en' ? 'OR REACH ME DIRECTLY' : 'সরাসরি যোগাযোগ করুন'}
              </p>

              <div className="mt-5 space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-500">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        EMAIL
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    title="Copy Email"
                    className="rounded-lg border border-slate-200/80 p-2 text-slate-500 transition hover:border-orange-500/40 hover:text-orange-500 dark:border-white/10 dark:text-slate-300"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-4 w-4 text-teal-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <a href={PROFILE.phoneHref} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/25 bg-orange-500/10 text-orange-500">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        PHONE
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    title="Copy Phone"
                    className="rounded-lg border border-slate-200/80 p-2 text-slate-500 transition hover:border-orange-500/40 hover:text-orange-500 dark:border-white/10 dark:text-slate-300"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="h-4 w-4 text-teal-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.025]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      LOCATION
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                {/* GitHub & LinkedIn */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition hover:border-orange-500/40 dark:border-white/10 dark:bg-white/[0.025]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="h-4.5 w-4.5 text-orange-500" />
                      <div>
                        <p className="font-mono text-[10px] uppercase text-slate-400">
                          GITHUB
                        </p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {PROFILE.githubHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition hover:border-teal-400/40 dark:border-white/10 dark:bg-white/[0.025]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="h-4.5 w-4.5 text-teal-400" />
                      <div>
                        <p className="font-mono text-[10px] uppercase text-slate-400">
                          LINKEDIN
                        </p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {PROFILE.linkedinHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.cvUrl}
              download="Ariful_Islam_CV.pdf"
              onClick={() => soundEngine.playClick()}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-orange-500/30 bg-orange-500/10 py-3.5 text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
              <Download className="h-4 w-4" />
              {lang === 'en' ? 'Download CV (PDF)' : 'সিভি ডাউনলোড করুন (PDF)'}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
