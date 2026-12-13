// Kanonis laporan I–V kini di /dashboard/fresh/laporan (DB fresh-start).
// Halaman lama ini dipertahankan sebagai pengalihan agar tautan lama tidak rusak.
import { redirect } from 'next/navigation'

export default function SafariLaporan5LamaPage() {
  redirect('/dashboard/fresh/laporan')
}
