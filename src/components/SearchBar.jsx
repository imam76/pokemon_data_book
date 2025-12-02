import React from 'react'

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand shadow-sm"
      type="search"
      placeholder="Cari Pokémon"
      aria-label="Cari Pokémon"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
