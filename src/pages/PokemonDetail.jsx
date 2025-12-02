import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchPokemon } from '../lib/pokeapi.js'
import TypeBadge from '../components/TypeBadge.jsx'
import StatBar from '../components/StatBar.jsx'

const TYPE_COLORS = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
}

function mToFt(m) {
  const ft = m * 3.28084
  const feet = Math.floor(ft)
  const inches = Math.round((ft - feet) * 12)
  return `${feet}′${inches}″`
}

export default function PokemonDetail() {
  const { name } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['pokemon', name],
    queryFn: ({ signal }) => fetchPokemon(name, signal),
    staleTime: 1000 * 60 * 30,
  })

  if (isLoading) return <div className="text-center py-10" aria-label="Memuat">Memuat…</div>
  if (isError) return <div role="alert" className="bg-red-900/40 text-red-200 border border-red-600 rounded-lg px-4 py-3">Gagal memuat detail</div>
  if (!data) return null

  const title = data.name?.[0]?.toUpperCase() + data.name?.slice(1)
  const img = data?.sprites?.other?.['official-artwork']?.front_default || ''
  const meters = (data.height || 0) / 10
  const kg = (data.weight || 0) / 10
  const lbs = Math.round(kg * 2.20462 * 10) / 10
  const primaryType = data.types?.[0]?.type?.name || 'normal'
  const accent = TYPE_COLORS[primaryType] || '#888'

  return (
    <article className="grid gap-4">
      <button className="self-start px-3 py-2 rounded-md border bg-white text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 shadow-sm" style={{ borderColor: accent }} onClick={() => navigate(-1)} aria-label="Kembali">Kembali</button>
      <div className="grid justify-items-center gap-2 pb-2">
        {img && <img className="w-48 md:w-64" src={img} alt={`Artwork of ${title}`} />}
        <h1 className="text-2xl font-bold" style={{ color: accent }} aria-label={title}>{title}</h1>
        <div className="flex gap-2.5 flex-wrap">
          {data.types?.map((t) => (
            <TypeBadge key={t.type.name} type={t} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <div className="flex justify-between bg-white border rounded-xl px-4 py-3 shadow-sm" style={{ borderColor: accent }}>
            <div className="text-slate-500">Tinggi</div>
            <div>{meters} m • {mToFt(meters)}</div>
          </div>
          <div className="flex justify-between bg-white border rounded-xl px-4 py-3 shadow-sm" style={{ borderColor: accent }}>
            <div className="text-slate-500">Berat</div>
            <div>{kg} kg • {lbs} lbs</div>
          </div>
        </div>
        <div className="grid gap-2 bg-white border rounded-xl px-4 py-3 shadow-sm" style={{ borderColor: accent }} aria-label="Stat dasar">
          {data.stats?.map((s) => (
            <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} color={accent} />
          ))}
        </div>
      </div>
    </article>
  )
}
