import React from 'react'
import { Link } from 'react-router-dom'
import TypeBadge from './TypeBadge.jsx'
import { useQueryClient } from '@tanstack/react-query'
import { fetchPokemon } from '../lib/pokeapi.js'
import { Sparkles, CircleDashed, Hexagon } from 'lucide-react'

const TYPE_GRADIENTS = {
  normal: 'bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800',
  fire: 'bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700',
  water: 'bg-gradient-to-br from-sky-500 via-sky-600 to-blue-700',
  electric: 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600',
  grass: 'bg-gradient-to-br from-green-500 via-green-600 to-emerald-700',
  ice: 'bg-gradient-to-br from-cyan-400 via-cyan-500 to-sky-600',
  fighting: 'bg-gradient-to-br from-red-600 via-red-700 to-rose-800',
  poison: 'bg-gradient-to-br from-fuchsia-600 via-purple-700 to-violet-800',
  ground: 'bg-gradient-to-br from-amber-700 via-yellow-800 to-orange-800',
  flying: 'bg-gradient-to-br from-indigo-500 via-violet-600 to-sky-500',
  psychic: 'bg-gradient-to-br from-pink-500 via-rose-600 to-red-700',
  bug: 'bg-gradient-to-br from-lime-500 via-lime-600 to-green-700',
  rock: 'bg-gradient-to-br from-stone-500 via-stone-600 to-stone-700',
  ghost: 'bg-gradient-to-br from-violet-800 via-purple-900 to-slate-800',
  dragon: 'bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800',
  dark: 'bg-gradient-to-br from-slate-900 via-slate-950 to-black',
  steel: 'bg-gradient-to-br from-gray-400 via-zinc-500 to-neutral-600',
  fairy: 'bg-gradient-to-br from-pink-400 via-pink-500 to-rose-600',
}


export default function PokemonCard({ pokemon }) {
  const qc = useQueryClient()
  const name = pokemon.name
  const img = pokemon?.sprites?.other?.['official-artwork']?.front_default || ''
  const primaryType = pokemon.types?.[0]?.type?.name || 'normal'
  const title = name?.[0]?.toUpperCase() + name?.slice(1)
  const gradientClass = TYPE_GRADIENTS[primaryType] || TYPE_GRADIENTS.normal
  const primaryAbility = (() => {
    const arr = pokemon?.abilities
    if (Array.isArray(arr) && arr.length > 0) {
      const a = arr.find((x) => !x.is_hidden) || arr[0]
      return a?.ability?.name || ''
    }
    return ''
  })()
  return (
    <Link
      to={`/pokemon/${name}`}
      className={`relative overflow-hidden rounded-2xl w-full min-h-[26rem] sm:min-h-[28rem] ring-2 ring-white/20 ring-inset transition-all duration-300 hover:-translate-y-2 active:scale-95 ${gradientClass}`}
      aria-label={`Open ${name}`}
      onMouseEnter={() =>
        qc.prefetchQuery({ queryKey: ['pokemon', name], queryFn: ({ signal }) => fetchPokemon(name, signal) })
      }
    >
      <div className="absolute top-5 left-5 md:top-6 md:left-6 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all cursor-pointer text-white drop-shadow-md">
        <Sparkles />
      </div>
      <div className="absolute top-5 right-5 md:top-6 md:right-6 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all cursor-pointer text-white drop-shadow-md">
        <CircleDashed />
      </div>
      <div className="relative h-full pt-6 before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.2),transparent_60%)] before:opacity-5 after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/5 after:to-transparent after:opacity-0 hover:after:opacity-100 after:transition-opacity" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,183,77,0.6),transparent_60%)] blur-3xl opacity-30" />
        <div className="mx-auto mt-7 relative z-10 w-52 h-52 md:w-56 md:h-56 drop-shadow-[0_0_30px_rgba(255,183,77,0.5)]">
          {img ? (
            <img src={img} alt={`Artwork of ${title}`} loading="lazy" className="w-full h-full object-contain filter drop-shadow-lg" />
          ) : (
            <div className="grid place-items-center w-full h-full text-white/90">
              <Hexagon />
            </div>
          )}
        </div>
        <div className="grid gap-3 px-6 mt-5">
          <div className="text-3xl font-extrabold text-white tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">{title}</div>
          {primaryAbility && (
            <div className="mt-1 text-xs text-white/90">
              Ability: <span className="capitalize">{primaryAbility}</span>
            </div>
          )}
          <div className="mt-2 flex gap-2 flex-wrap">
            {pokemon.types?.map((t) => (
              <TypeBadge key={t.type.name} type={t} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
