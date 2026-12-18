import { permanentRedirect } from 'next/navigation'

// Rute lama tanpa penanda jenis; diarahkan ke tab jenis V supaya tidak kehilangan konteks.
export default function SafariLaporan5Page() {
  permanentRedirect('/dashboard/safari/laporan?jenis=V')
}
