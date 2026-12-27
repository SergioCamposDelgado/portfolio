import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';

export function Contact() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="card-surface bg-signal-grid relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow={t(UI_COPY.contact.eyebrow, lang)}
                  title={t(UI_COPY.contact.title, lang)}
                  subtitle={t(UI_COPY.contact.subtitle, lang)}
                />

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>
                      {copied
                        ? t(UI_COPY.contact.copied, lang)
                        : t(UI_COPY.contact.copyEmail, lang)}
                    </span>
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-elevated px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t(UI_COPY.contact.sendEmail, lang)}</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Linkedin className="h-4 w-4" />
                    {t(UI_COPY.contact.linkedin, lang)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Github className="h-4 w-4" />
                    {t(UI_COPY.contact.github, lang)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-5 font-mono text-xs text-muted">{PROFILE.email}</p>
              </div>

              {/* Direct CV PDF downloads */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-line-strong bg-elevated/90 p-5 backdrop-blur-sm sm:p-6">
                  <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
                    {t(UI_COPY.contact.cvBoxTitle, lang)}
                  </p>
                  <p className="mt-1.5 text-sm text-muted">{t(UI_COPY.contact.cvBoxSub, lang)}</p>

                  <div className="mt-4 space-y-2.5">
                    {PROFILE.cvs.map((cv) => (
                      <a
                        key={cv.id}
                        href={assetUrl(cv.path)}
                        download={cv.filename}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-subtle/60 px-4 py-3 transition-colors hover:border-accent"
                      >
                        <div className="flex items-center gap-3">
                          <FileDown className="h-4 w-4 shrink-0 text-accent" />
                          <span className="text-sm font-medium text-ink">{t(cv.label, lang)}</span>
                        </div>
                        <span className="font-mono text-[11px] text-muted group-hover:text-accent">
                          PDF
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
