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
 * Page 6 (Left / Verso) — Elevated stationery card with wax-seal envelope & underlined letter form.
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

        {/* Layered correspondence card */}
        <div className="paper-card-3d flex items-center gap-2.5 rounded-[3px] px-2.5 py-2">
          <div className="relative h-12 w-14 shrink-0 overflow-hidden">
            <Image
              src={data.envelopeAssetPath}
              alt="Wax-sealed cotton envelope"
              fill
              sizes="64px"
              className="book-img-feather scale-125 object-contain"
            />
          </div>

          <div className="min-w-0 space-y-0.5">
            <p className="truncate font-display text-[length:var(--bk-body)] font-bold text-[#1e1510]">
              {data.email}
            </p>
            <div className="flex items-center gap-3 text-[length:var(--bk-meta)]">
              <a
                href={`mailto:${data.email}`}
                className="whitespace-nowrap border-b border-bordeaux/55 pb-0.5 font-sans font-semibold text-bordeaux hover:text-bordeaux-dark"
              >
                Kirim Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 whitespace-nowrap font-sans font-semibold uppercase tracking-wider text-[#4b3b2f] hover:text-[#1e1510]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-sage-dark" />
                    Disalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin
                  </>
                )}
              </button>
            </div>
            <p className="truncate font-sans text-[length:var(--bk-meta)] font-medium text-[#4b3b2f]">
              {data.location} · {data.timezone}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleComposeSubmit} className="space-y-2">
        <p className="font-serif text-[length:var(--bk-body)] font-semibold italic text-bordeaux">
          Tulis pesan singkat
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <input
            id="postcard-name"
            type="text"
            aria-label="Nama Anda"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full border-b border-ink/35 bg-transparent py-1 font-sans text-[length:var(--bk-sub)] text-[#1e1510] placeholder:text-[#675446] focus:border-bordeaux focus:outline-none"
          />
          <input
            id="postcard-subject"
            type="text"
            aria-label="Subjek"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subjek"
            className="w-full border-b border-ink/35 bg-transparent py-1 font-sans text-[length:var(--bk-sub)] text-[#1e1510] placeholder:text-[#675446] focus:border-bordeaux focus:outline-none"
          />
        </div>

        <textarea
          id="postcard-message"
          rows={2}
          aria-label="Isi Pesan"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Isi pesan Anda…"
          className="w-full resize-none border-b border-ink/35 bg-transparent py-1 font-sans text-[length:var(--bk-sub)] leading-relaxed text-[#1e1510] placeholder:text-[#675446] focus:border-bordeaux focus:outline-none"
        />

        <button
          type="submit"
          className="tactile-btn-bordeaux inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] px-3 py-1.5 font-sans text-[length:var(--bk-meta)] font-semibold uppercase tracking-wider"
        >
          <Send className="h-3 w-3" />
          <span>Buka Draf Email</span>
        </button>
      </form>
    </section>
  );
}

/**
 * Page 6 (Right / Recto) — Elevated archival social directory & closing colophon.
 */
export function ContactRightPage({ data }: ContactRightPageProps) {
  return (
    <section
      aria-label="Social media and channels"
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <h2 className="font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.16em] text-bordeaux">
            Réseaux Sociaux
          </h2>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-brass/55 to-transparent"
          />
        </div>

        <ul className="paper-card-3d divide-y divide-ink/15 rounded-[3px] px-2.5 py-1">
          {data.socials.map((social) => {
            const isMailto = social.url.startsWith('mailto:');
            return (
              <li key={social.id}>
                <a
                  href={social.url}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  className="group flex items-center justify-between gap-2 rounded-[2px] px-1 py-2 transition hover:bg-parchment-200/45"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bordeaux/25 bg-[#fbf6ec] text-bordeaux shadow-[0_1px_2px_rgba(29,20,14,0.12)] transition group-hover:border-bordeaux/60 group-hover:bg-bordeaux group-hover:text-[#faf6ee]">
                      <SocialPlatformIcon icon={social.icon} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <p className="font-display text-[length:var(--bk-body)] font-bold text-[#1e1510] transition-colors group-hover:text-bordeaux">
                        {social.platform}
                      </p>
                      <p className="truncate font-mono text-[length:var(--bk-meta)] font-medium text-[#4b3b2f]">
                        {social.handle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5c493b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bordeaux" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-ink/15 pt-2 text-center">
        <p className="font-serif text-[length:var(--bk-sub)] font-semibold tracking-[0.26em] text-brass-dark">
          — ✦ —
        </p>
        <p className="mt-0.5 font-serif text-[length:var(--bk-sub)] font-semibold italic text-[#35271d]">
          Merci d&rsquo;avoir parcouru ce volume.
        </p>
      </div>
    </section>
  );
}
