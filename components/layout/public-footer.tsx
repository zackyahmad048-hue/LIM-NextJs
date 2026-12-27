// src/components/layout/public-footer.tsx
import Link from 'next/link'
import Image from 'next/image'
import { FacebookIcon, ThreadsIcon, TiktokIcon, XIcon, YoutubeIcon } from '@/components/layout/social-icons'

// TODO: ganti "#" dengan URL profil resmi LIM di setiap platform.
const socialLinks = [
  { name: 'YouTube', href: '#', Icon: YoutubeIcon },
  { name: 'Facebook', href: '#', Icon: FacebookIcon },
  { name: 'X', href: '#', Icon: XIcon },
  { name: 'TikTok', href: '#', Icon: TiktokIcon },
  { name: 'Threads', href: '#', Icon: ThreadsIcon },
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
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border transition-colors hover:bg-primary hover:text-primary-foreground hover:ring-primary lg:size-9 lg:min-h-0 lg:min-w-0"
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
    <div className="mt-8 border-t border-border pt-4 text-center text-xs text-muted-foreground">
      {/* Pengecualian UI-MOBILE-STANDAR: teks hak cipta footer publik tetap kecil. */}
      &copy; {year} Lembaga Ittihadul Muballighin Pondok Pesantren
      Lirboyo. Hak cipta dilindungi undang-undang.
    </div>
  )
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-muted">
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
                className="rounded-md dark:brightness-0 dark:invert"
              />
              <span className="text-base font-semibold text-foreground">
                LIM Digital Platform
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Menegakkan Ajaran Islam Ahlu as-Sunnah wa al-Jama&apos;ah melalui
              digitalisasi organisasi yang terstruktur, transparan, dan
              akuntabel.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Tautan Cepat</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 gap-y-2 text-sm">
              <li>
                <Link
                  href="/artikel"
                  className="flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary-text lg:min-h-0"
                >
                  Portal Artikel
                </Link>
              </li>
              <li>
                <Link
                  href="/falak"
                  className="flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary-text lg:min-h-0"
                >
                  Jadwal Shalat
                </Link>
              </li>
              <li>
                <Link
                  href="/verifikasi"
                  className="flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary-text lg:min-h-0"
                >
                  Verifikasi Surat
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="flex min-h-9 items-center text-muted-foreground transition-colors hover:text-primary-text lg:min-h-0"
                >
                  Tentang LIM
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Kontak</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Pondok Pesantren Lirboyo</li>
              <li>Kota Kediri, Jawa Timur</li>
              <li>
                <a
                  href="mailto:info@lim.or.id"
                  className="flex min-h-11 items-center transition-colors hover:text-primary-text lg:min-h-0"
                >
                  info@lim.or.id
                </a>
              </li>
            </ul>

            <h3 className="mt-4 text-sm font-semibold text-foreground">Ikuti kami di</h3>
            <SocialLinks />
          </div>
        </div>

        {/* Copyright */}
        <Copyright />
      </div>
    </footer>
  )
}