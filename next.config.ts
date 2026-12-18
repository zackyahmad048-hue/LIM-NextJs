import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // Old TitikSafari route was split into titik-mukim + titik-dakwah.
      { source: '/dashboard/safari/titik/:path*', destination: '/dashboard/safari', permanent: true },
      // Fresh-start dipensiunkan (ADR-018 PR-6): route kanonis di /dashboard/safari/*.
      { source: '/dashboard/fresh/jurnal', destination: '/dashboard/safari/jurnal', permanent: true },
      { source: '/dashboard/fresh/laporan', destination: '/dashboard/safari/laporan', permanent: true },
      { source: '/dashboard/fresh/laporan/:path*', destination: '/dashboard/safari/laporan', permanent: true },
      { source: '/dashboard/fresh/akun/:path*', destination: '/dashboard/pengguna', permanent: true },
      { source: '/dashboard/fresh/:path*', destination: '/dashboard/safari', permanent: true },
    ]
  },
  images: {
    qualities: [75],
  },
  turbopack: {
    // Prisma's generated client resolves paths at runtime; the tracing warning is expected and harmless here.
    ignoreIssue: [{ path: /generated[\\/]client[\\/]/, title: /Dynamic filesystem access/ }],
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
