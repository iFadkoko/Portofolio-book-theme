import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 — Halaman Tidak Ditemukan',
  description: 'Halaman yang diminta tidak ditemukan dalam katalog portofolio ini.',
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12 text-[#f5efe4]">
      <div className="max-w-md w-full rounded-sm border border-[#b08a4b]/35 bg-[#1d140e]/85 px-8 py-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-sm">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#b08a4b]">
          Errata &middot; Folio Hilang
        </p>
        <h1 className="mt-3 font-serif text-6xl font-medium tracking-tight text-[#faf6ee]">
          404
        </h1>
        <div className="editorial-rule my-5" />
        <h2 className="font-serif text-xl text-[#f5efe4]">
          Halaman Tidak Ditemukan
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#d7cab6]/85">
          Lembar yang kamu cari tidak tersedia atau alamatnya sudah berpindah.
          Silakan kembali ke sampul utama buku portofolio.
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#b08a4b]/50 bg-[#6b2737] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#faf6ee] transition-colors hover:bg-[#7f3042]"
          >
            Kembali ke Sampul
          </Link>
        </div>
      </div>
    </main>
  );
}
