import React, { useEffect, useMemo, useState } from 'react'
import { useQuery, useQueries } from '@tanstack/react-query'
import { fetchPokemonList, fetchPokemon, fetchPokemonByNameGraphQL } from '../lib/pokeapi.js'
import PokemonCard from '../components/PokemonCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Pagination from '../components/Pagination.jsx'
import Loader from '../components/Loader.jsx'

const LIMIT = 20

export default function PokemonList() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const listQuery = useQuery({
    queryKey: ['pokemon:list', page, LIMIT],
    queryFn: ({ signal }) => fetchPokemonList(page, LIMIT, signal),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 5,
  })

  const detailQueries = useQueries({
    queries: (listQuery.data?.results ?? []).map((r) => ({
      queryKey: ['pokemon', r.name],
      queryFn: ({ signal }) => fetchPokemon(r.name, signal),
      staleTime: 1000 * 60 * 30,
    })),
  })

  const items = detailQueries.map((q) => q.data).filter(Boolean)
  const loading = listQuery.isLoading || detailQueries.some((q) => q.isLoading)
  const error = listQuery.isError ? 'Gagal memuat data' : ''
  const count = listQuery.data?.count ?? 0

  const filtered = useMemo(() => {
    if (!search) return items
    return items.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  }, [items, search])

  const pages = Math.max(1, Math.ceil(count / LIMIT))

  const [debouncedSearch, setDebouncedSearch] = useState('')
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 300)
    return () => clearTimeout(t)
  }, [search])

  const searchActive = debouncedSearch.length > 0
  const searchQuery = useQuery({
    queryKey: ['pokemon:search:gql', debouncedSearch, page, LIMIT],
    queryFn: ({ signal }) =>
      fetchPokemonByNameGraphQL(`%${debouncedSearch}%`, LIMIT, (page - 1) * LIMIT, signal),
    enabled: searchActive,
    retry: false,
    keepPreviousData: true,
    staleTime: 1000 * 60 * 10,
  })

  return (
    <section>
      <div className="flex gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} />
      </div>
      {searchActive ? (
        searchQuery.isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <Loader rows={LIMIT} />
          </div>
        ) : searchQuery.isError ? (
          <div role="status" className="bg-yellow-900/40 text-yellow-200 border border-yellow-600 rounded-lg px-6 py-4">Tidak ada hasil</div>
        ) : (searchQuery.data?.results?.length ?? 0) === 0 ? (
          <div role="status" className="bg-yellow-900/40 text-yellow-200 border border-yellow-600 rounded-lg px-4 py-3">Tidak ada hasil</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {searchQuery.data.results.map((p) => (
              <PokemonCard key={p.name} pokemon={p} />
            ))}
          </div>
        )
      ) : (
        loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            <Loader rows={LIMIT} />
          </div>
        ) : error ? (
          <div role="alert" className="bg-red-900/40 text-red-200 border border-red-600 rounded-lg px-6 py-4">{error}</div>
        ) : filtered.length === 0 ? (
          <div role="status" className="bg-yellow-900/40 text-yellow-200 border border-yellow-600 rounded-lg px-6 py-4">Tidak ada hasil</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {filtered.map((p) => (
              <PokemonCard key={p.name} pokemon={p} />
            ))}
          </div>
        )
      )}
      {(() => {
        if (searchActive) {
          const searchCount = searchQuery.data?.count ?? 0
          const searchPages = Math.max(1, Math.ceil(searchCount / LIMIT))
          return <Pagination page={page} pages={searchPages} onChange={setPage} />
        }
        return <Pagination page={page} pages={pages} onChange={setPage} />
      })()}
    </section>
  )
}
