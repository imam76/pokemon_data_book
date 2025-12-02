import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid gap-3 justify-items-center py-10">
      <h2 className="text-xl font-bold">Halaman tidak ditemukan</h2>
      <Link to="/" className="px-3 py-2 rounded-md border border-slate-800 bg-slate-800/50 text-slate-100 hover:border-brand focus:outline-none focus:ring-2 focus:ring-brand">Kembali ke daftar</Link>
    </div>
  )
}
