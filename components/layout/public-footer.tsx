// src/components/layout/public-footer.tsx
import Link from 'next/link'
import Image from 'next/image'
import { FacebookIcon, ThreadsIcon, TiktokIcon, XIcon, YoutubeIcon } from '@/components/layout/social-icons'

const socialLinks = [
  { name: 'YouTube', href: 'https://youtube.com/@lim.or.id', Icon: YoutubeIcon },
  { name: 'Facebook', href: 'https://facebook.com/lim.or.id', Icon: FacebookIcon },
  { name: 'X', href: 'https://x.com/lim_or_id', Icon: XIcon },
  { name: 'TikTok', href: 'https://tiktok.com/@lim.or.id', Icon: TiktokIcon },
  { name: 'Threads', href: 'https://threads.com/@lim.or.id', Icon: ThreadsIcon },
] as const

function SocialLinks() {
  return (
    <ul className="mt-5 flex items-center gap-2">
      {socialLinks.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-primary-foreground ring-1 ring-primary-foreground/40 transition-colors hover:bg-primary-foreground hover:text-primary hover:ring-primary-foreground lg:size-9 lg:min-h-0 lg:min-w-0"
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}

// 'use cache' agar new Date() legal saat prerender; tahun ikut naik saat cache ter-revalidate
async function Copyright() {
  'use cache'
  const year = new Date().getFullYear()
  return (
    <div className="mt-8 border-t border-primary-foreground/20 pt-4 text-center text-xs text-primary-foreground/75">
      {/* Pengecualian UI-MOBILE-STANDAR: teks hak cipta footer publik tetap kecil. */}
      &copy; {year} Lembaga Ittihadul Muballighin Pondok Pesantren
      Lirboyo. Hak cipta dilindungi undang-undang.
    </div>
  )
}

export function PublicFooter() {
  return (
    <footer className="bg-linear-to-br from-primary via-primary/80 to-primary/30 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo_lim.svg"
                alt="Logo Lembaga Ittihadul Muballighin"
                width={36}
                height={40}
                unoptimized
                className="rounded-md brightness-0 invert"
              />
              <span className="text-base font-semibold text-primary-foreground">
                Lembaga Ittihadul Muballighin
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
              Menegakkan Ajaran Islam Ahlu as-Sunnah wa al-Jama&apos;ah melalui
              digitalisasi organisasi yang terstruktur, transparan, dan
              akuntabel.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground">Tautan Cepat</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 gap-y-2 text-sm">
              <li>
                <Link
                  href="/artikel"
                  className="flex min-h-9 items-center text-primary-foreground/85 transition-colors hover:text-primary-foreground lg:min-h-0"
                >
                  Portal Artikel
                </Link>
              </li>
              <li>
                <Link
                  href="/falak"
                  className="flex min-h-9 items-center text-primary-foreground/85 transition-colors hover:text-primary-foreground lg:min-h-0"
                >
                  Jadwal Shalat
                </Link>
              </li>
              <li>
                <Link
                  href="/verifikasi"
                  className="flex min-h-9 items-center text-primary-foreground/85 transition-colors hover:text-primary-foreground lg:min-h-0"
                >
                  Verifikasi Surat
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="flex min-h-9 items-center text-primary-foreground/85 transition-colors hover:text-primary-foreground lg:min-h-0"
                >
                  Tentang LIM
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-primary-foreground">Gedung Sekretariat LIM</h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-primary-foreground/85">
              <li>
                Jl. KH. Abd Karim, RT.02/RW.01, Lirboyo
                <span className="block">Kec. Mojoroto, Kota Kediri, Jawa Timur 64117</span>
              </li>
              <li>
                <a
                  href="tel:+6281367891910"
                  className="flex min-h-11 items-center transition-colors hover:text-primary-foreground lg:min-h-0"
                >
                  0813-6789-1910
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@lim.or.id"
                  className="flex min-h-11 items-center transition-colors hover:text-primary-foreground lg:min-h-0"
                >
                  info@lim.or.id
                </a>
              </li>
            </ul>

            <h3 className="mt-4 text-sm font-semibold text-primary-foreground">Ikuti kami di</h3>
            <SocialLinks />
          </div>
        </div>

        {/* Copyright */}
        <Copyright />
      </div>
    </footer>
  )
}