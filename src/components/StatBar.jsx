import React from 'react'

export default function StatBar({ name, value, color }) {
  const pct = Math.min(100, Math.round((value / 200) * 100))
  return (
    <div className="grid grid-cols-[120px_1fr_48px] items-center gap-2">
      <div className="capitalize text-slate-400">{name}</div>
      <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
        <div className="h-full bg-brand" style={{ width: pct + '%', backgroundColor: color }} />
      </div>
      <div className="text-right" aria-label={`${name} ${value}`}>{value}</div>
    </div>
  )
}
