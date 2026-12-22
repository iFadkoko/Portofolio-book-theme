'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import type { BookPageMeta, ContactData, SocialIconKey } from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface ContactLeftPageProps {
  data: ContactData;
  pageMeta: BookPageMeta;
}

export interface ContactRightPageProps {
  data: ContactData;
}

function SocialPlatformIcon({ icon }: { icon: SocialIconKey }) {
  switch (icon) {
    case 'email':
      return <Mail className="h-3.5 w-3.5" />;
    case 'github':
      return <Github className="h-3.5 w-3.5" />;
    case 'linkedin':
      return <Linkedin className="h-3.5 w-3.5" />;
    case 'instagram':
      return <Instagram className="h-3.5 w-3.5" />;
    case 'whatsapp':
      return <MessageCircle className="h-3.5 w-3.5" />;
    case 'behance':
    case 'globe':
    default:
      return <Globe className="h-3.5 w-3.5" />;
  }
}

/**
 * Page 6 (Left / Verso) — Softly feathered wax-seal envelope, readable email & underlined letter form.
 */
export function ContactLeftPage({ data, pageMeta }: ContactLeftPageProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${data.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject =
      subject.trim() ||
      `Bonjour from ${senderName.trim() || 'Portfolio Visitor'}`;
    const bodyLines = [
      senderName.trim() ? `Dari: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line, idx) => idx !== 0 || Boolean(line))
      .join('\n');

    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  return (
    <section
      aria-label={data.sectionTitle}
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div>
        <EditorialHeader
          numeral={pageMeta.numeral}
          frenchSubtitle={data.frenchSubtitle}
          title={data.sectionTitle}
          description={data.headline}
        />

        <div className="flex items-center gap-2 border-b border-ink/12 pb-2">
          <div className="relative h-11 w-12 shrink-0 overflow-hidden">
            <Image
              src={data.envelopeAssetPath}
              alt="Wax-sealed cotton envelope"
              fill
              sizes="64px"
              className="book-img-feather object-contain scale-125"
            />
          </div>

          <div className="min-w-0 space-y-0.5">
            <p className="truncate font-display text-[length:var(--bk-sub)] font-bold text-ink">
              {data.email}
            </p>
            <div className="flex items-center gap-2.5 text-[length:var(--bk-meta)]">
              <a
                href={`mailto:${data.email}`}
                className="whitespace-nowrap border-b border-bordeaux/50 pb-0.5 font-serif italic text-bordeaux hover:text-bordeaux-dark"
              >
                Kirim Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 whitespace-nowrap font-sans uppercase tracking-wider text-ink-muted hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-2.5 w-2.5 text-sage-dark" />
                    Disalin
                  </>
                ) : (
                  <>
                    <Copy className="h-2.5 w-2.5" />
                    Salin
                  </>
                )}
              </button>
            </div>
            <p className="truncate font-sans text-[length:var(--bk-meta)] text-ink-muted">
              {data.location} · {data.timezone}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleComposeSubmit} className="space-y-1.5">
        <p className="font-serif italic text-[length:var(--bk-sub)] text-bordeaux">
          Tulis pesan singkat
        </p>

        <div className="grid grid-cols-2 gap-2">
          <input
            id="postcard-name"
            type="text"
            aria-label="Nama Anda"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full border-b border-ink/25 bg-transparent py-1 text-[length:var(--bk-sub)] text-ink placeholder:text-ink-faint focus:border-bordeaux focus:outline-none"
          />
          <input
            id="postcard-subject"
            type="text"
            aria-label="Subjek"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subjek"
            className="w-full border-b border-ink/25 bg-transparent py-1 text-[length:var(--bk-sub)] text-ink placeholder:text-ink-faint focus:border-bordeaux focus:outline-none"
          />
        </div>

        <textarea
          id="postcard-message"
          rows={2}
          aria-label="Isi Pesan"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Isi pesan Anda…"
          className="w-full resize-none border-b border-ink/25 bg-transparent py-1 text-[length:var(--bk-sub)] text-ink placeholder:text-ink-faint focus:border-bordeaux focus:outline-none"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm bg-bordeaux px-3 py-1.5 font-sans text-[length:var(--bk-meta)] font-medium uppercase tracking-wider text-parchment-50 transition hover:bg-bordeaux-dark"
        >
          <Send className="h-2.5 w-2.5" />
          <span>Buka Draf Email</span>
        </button>
      </form>
    </section>
  );
}

/**
 * Page 6 (Right / Recto) — Clean hairline-ruled social directory & closing colophon.
 */
export function ContactRightPage({ data }: ContactRightPageProps) {
  return (
    <section
      aria-label="Social media and channels"
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="space-y-1.5">
        <h2 className="border-b border-ink/15 pb-1 font-sans text-[length:var(--bk-meta)] font-semibold uppercase tracking-[0.18em] text-bordeaux">
          Réseaux Sociaux
        </h2>

        <ul className="divide-y divide-ink/12">
          {data.socials.map((social) => {
            const isMailto = social.url.startsWith('mailto:');
            return (
              <li key={social.id}>
                <a
                  href={social.url}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  className="group flex items-center justify-between gap-2 py-1.5 transition"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-bordeaux">
                      <SocialPlatformIcon icon={social.icon} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="font-display text-[length:var(--bk-body)] font-bold text-ink transition-colors group-hover:text-bordeaux">
                        {social.platform}
                      </p>
                      <p className="truncate font-mono text-[length:var(--bk-meta)] text-ink-muted">
                        {social.handle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-3 w-3 shrink-0 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bordeaux" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-ink/12 pt-2 text-center">
        <p className="font-serif text-[length:var(--bk-meta)] tracking-[0.26em] text-brass-dark">
          — ✦ —
        </p>
        <p className="mt-0.5 font-serif italic text-[length:var(--bk-sub)] text-ink-soft">
          Merci d&rsquo;avoir parcouru ce volume.
        </p>
      </div>
    </section>
  );
}
