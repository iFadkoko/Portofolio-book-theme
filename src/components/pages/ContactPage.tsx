'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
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
      return <Mail className="h-4 w-4" />;
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" />;
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4" />;
    case 'behance':
    case 'globe':
    default:
      return <Globe className="h-4 w-4" />;
  }
}

/**
 * Page 6 (Left / Verso) — Wax-sealed envelope card, direct email & postcard composer.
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

    const mailtoHref = `mailto:${data.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoHref;
  };

  return (
    <section aria-label={data.sectionTitle} className="space-y-4">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.headline}
        rightBadge={data.timezone}
      />

      {/* Wax-Sealed Envelope & Direct Contact Card */}
      <div className="paper-cream space-y-3.5 rounded-sm border border-ink/20 p-4 shadow-note">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-sm bg-parchment-50">
            <Image
              src={data.envelopeAssetPath}
              alt="Handmade cotton envelope sealed with red wax"
              fill
              sizes="140px"
              className="object-contain scale-125 mix-blend-multiply"
            />
          </div>

          <div className="space-y-1 text-center sm:text-left">
            <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-bordeaux">
              Carte de Correspondance
            </span>
            <p className="font-sans text-[11px] leading-relaxed text-ink-soft">
              {data.invitation}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 rounded-sm border border-ink/15 bg-parchment-50/90 p-3">
          <div>
            <span className="block font-sans text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              Alamat Surat Elektronik
            </span>
            <p className="mt-0.5 break-all font-display text-base font-semibold text-ink">
              {data.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-1.5 rounded-sm bg-bordeaux px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-parchment-50 transition hover:bg-bordeaux-dark"
            >
              <Mail className="h-3 w-3" />
              <span>Kirim Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-sm border border-ink/25 bg-parchment-50 px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-ink transition hover:border-bordeaux/50"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-sage" />
                  <span className="text-sage-dark">Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-bordeaux" />
                  <span>Salin Email</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-dashed border-ink/15 pt-2 text-[10px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0 text-bordeaux" />
              {data.location}
            </span>
            {data.phoneDisplay && (
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3 w-3 shrink-0 text-brass-dark" />
                {data.phoneDisplay}
              </span>
            )}
          </div>

          <p className="flex items-center gap-1 font-serif italic text-[11px] text-ink-soft">
            <Clock className="h-3 w-3 shrink-0 text-sage" />
            {data.availabilityNote}
          </p>
        </div>
      </div>

      {/* Static-Export Friendly Postcard Composer */}
      <form
        onSubmit={handleComposeSubmit}
        className="space-y-2.5 rounded-sm border border-ink/20 bg-parchment-50/85 p-3.5"
      >
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-ink">
            Tulis Pesan Singkat
          </h2>
          <span className="font-serif italic text-[11px] text-bordeaux">
            Via Mail Client
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input
            id="postcard-name"
            type="text"
            aria-label="Nama Anda"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full rounded-sm border border-ink/20 bg-parchment-50 px-2.5 py-1.5 text-[11px] text-ink placeholder:text-ink-faint focus:border-bordeaux focus:outline-none"
          />
          <input
            id="postcard-subject"
            type="text"
            aria-label="Subjek"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subjek pesan"
            className="w-full rounded-sm border border-ink/20 bg-parchment-50 px-2.5 py-1.5 text-[11px] text-ink placeholder:text-ink-faint focus:border-bordeaux focus:outline-none"
          />
        </div>

        <textarea
          id="postcard-message"
          rows={2}
          aria-label="Isi Pesan"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Halo, saya tertarik untuk berdiskusi mengenai..."
          className="w-full resize-none rounded-sm border border-ink/20 bg-parchment-50 px-2.5 py-1.5 text-[11px] text-ink placeholder:text-ink-faint focus:border-bordeaux focus:outline-none"
        />

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-sm border border-bordeaux bg-bordeaux px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-parchment-50 shadow-sm transition hover:bg-bordeaux-dark"
        >
          <Send className="h-3 w-3" />
          <span>Buka Draf Surat</span>
        </button>
      </form>
    </section>
  );
}

/**
 * Page 6 (Right / Recto) — Social media directory & closing editorial vignette.
 */
export function ContactRightPage({ data }: ContactRightPageProps) {
  return (
    <section aria-label="Social media and channels" className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-ink/15 pb-2">
          <h2 className="font-display text-lg font-bold text-ink">
            Sosial Media &amp; Kanal
          </h2>
          <span className="font-serif italic text-xs text-bordeaux">
            Réseaux Sociaux
          </span>
        </div>

        <div className="space-y-2.5">
          {data.socials.map((social) => {
            const isMailto = social.url.startsWith('mailto:');
            return (
              <a
                key={social.id}
                href={social.url}
                target={isMailto ? undefined : '_blank'}
                rel={isMailto ? undefined : 'noopener noreferrer'}
                className="paper-cream group flex items-start justify-between gap-3 rounded-sm border border-ink/20 p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-bordeaux/50 hover:shadow-note"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-ink/15 bg-parchment-100 text-bordeaux transition group-hover:bg-bordeaux group-hover:text-parchment-50">
                    <SocialPlatformIcon icon={social.icon} />
                  </span>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <h3 className="font-display text-sm font-bold text-ink transition-colors group-hover:text-bordeaux xl:text-base">
                        {social.platform}
                      </h3>
                      <span className="truncate font-mono text-[10px] text-bordeaux">
                        {social.handle}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] leading-snug text-ink-muted">
                      {social.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bordeaux" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Delicate French Closing Colophon Vignette */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/75 px-4 py-3 text-center">
        <p className="font-serif text-sm tracking-[0.25em] text-brass-dark">
          — ✦ —
        </p>
        <p className="mt-1 font-serif italic text-xs text-ink-soft">
          Merci d&rsquo;avoir parcouru ce volume.
        </p>
        <p className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.2em] text-bordeaux">
          Fin du Volume I · À Bientôt
        </p>
      </div>
    </section>
  );
}
