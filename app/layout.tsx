import type { Metadata, Viewport } from "next";
import { Noto_Sans, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LIM Digital Platform",
    template: "%s | LIM",
  },
  description:
    "Platform digital Lembaga Ittihadul Muballighin (LIM) — Pondok Pesantren Lirboyo",
};

// viewport-fit=cover membuat env(safe-area-inset-*) bernilai nyata di iOS notch/home
// indicator (sebelumnya inset = 0 sehingga padding safe-area di sidebar/dashboard/dialog
// tidak berpengaruh). width & initialScale eksplisit agar tetap sama seperti default.
// Sensitivitas zoom tidak dibatasi (userScalable/maximumScale sengaja tidak diset).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${notoSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-motion-pending','');",
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
