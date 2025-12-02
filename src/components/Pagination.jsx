import React from 'react'

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  const start = Math.max(1, page - 2)
  const end = Math.min(pages, start + 4)
  const nums = []
  for (let i = start; i <= end; i++) nums.push(i)
  return (
    <nav className="flex gap-2 items-center justify-center mt-4" aria-label="Pagination">
      <button
        className="px-3 py-2 rounded-lg border border-slate-800 bg-slate-800/50 text-slate-100 disabled:opacity-50 hover:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Halaman sebelumnya"
      >
        Prev
      </button>
      {nums.map((n) => (
        <button
          key={n}
          className={`px-3 py-2 rounded-lg border ${n === page ? 'bg-brand text-slate-900 border-brand' : 'border-slate-800 bg-slate-800/50 text-slate-100 hover:border-brand'} focus:outline-none focus:ring-2 focus:ring-brand`}
          onClick={() => onChange(n)}
          aria-current={n === page ? 'page' : undefined}
        >
          {n}
        </button>
      ))}
      <button
        className="px-3 py-2 rounded-lg border border-slate-800 bg-slate-800/50 text-slate-100 disabled:opacity-50 hover:border-brand focus:outline-none focus:ring-2 focus:ring-brand"
        onClick={() => onChange(Math.min(pages, page + 1))}
        disabled={page === pages}
        aria-label="Halaman berikutnya"
      >
        Next
      </button>
    </nav>
  )
}
