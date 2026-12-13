// Kanonis form jurnal kini di /dashboard/fresh/jurnal (DB fresh-start).
// Halaman lama ini dipertahankan sebagai pengalihan agar tautan lama tidak rusak.
import { redirect } from 'next/navigation'

export default function SafariJurnalLamaPage() {
  redirect('/dashboard/fresh/jurnal')
}
