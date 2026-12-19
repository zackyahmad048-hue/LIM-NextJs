'use client'

import { Component, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'

/** Tombol "Coba lagi" untuk blok yang gagal: muat ulang data halaman tanpa pindah. */
export function CobaLagi() {
  const router = useRouter()
  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className="min-h-11 rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
    >
      Coba lagi
    </button>
  )
}

/**
 * Batas error per blok beranda: blok yang gagal hanya menampilkan pesan ramah
 * di tempatnya; halaman dan blok lain tetap tampil. Tidak ada detail error/teknis.
 */
export class BerandaBlockErrorBoundary extends Component<{ children: ReactNode }, { gagal: boolean }> {
  state = { gagal: false }

  static getDerivedStateFromError() {
    return { gagal: true }
  }

  render() {
    if (this.state.gagal) {
      return (
        <div role="alert" className="rounded-lg border p-4 text-sm">
          <p className="font-medium">Bagian ini belum bisa dimuat.</p>
          <p className="mt-1 text-muted-foreground">Silakan coba lagi sebentar lagi.</p>
          <div className="mt-3">
            <CobaLagi />
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
