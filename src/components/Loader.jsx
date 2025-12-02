import React from 'react'

export default function Loader({ rows = 6 }) {
  return (
    <div className="contents" aria-label="Memuat">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-44 md:h-48 bg-slate-800 rounded-xl animate-pulse" />
      ))}
    </div>
  )
}
