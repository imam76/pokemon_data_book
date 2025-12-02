import http from './http.js'
import axios from 'axios'

export async function fetchPokemon(name, signal) {
  const key = String(name).toLowerCase()
  const { data } = await http.get(`/pokemon/${key}`, { signal })
  return data
}

export async function fetchPokemonList(page, limit, signal) {
  const offset = (page - 1) * limit
  const { data } = await http.get('/pokemon', { params: { limit, offset }, signal })
  return data
}

export function normalizePokemonFromGraphQL(node) {
  if (!node) return null
  const name = node?.name ?? node?.pokemon?.name ?? node?.species?.name ?? ''
  const height = node?.height ?? node?.pokemon?.height ?? null
  const weight = node?.weight ?? node?.pokemon?.weight ?? null
  const typesRaw = node?.types ?? node?.pokemon?.types ?? node?.typeEdges ?? []
  const types = Array.isArray(typesRaw)
    ? typesRaw.map((t) => {
      const typeName = t?.pokemon_v2_type?.name ?? t?.type?.name ?? t?.name ?? t?.typeName ?? ''
      return { type: { name: typeName } }
    })
    : []
  const statsRaw = node?.stats ?? node?.pokemon?.stats ?? node?.statEdges ?? []
  const stats = Array.isArray(statsRaw)
    ? statsRaw.map((s) => {
      const statName = s?.stat?.name ?? s?.name ?? s?.statName ?? ''
      const baseStat = s?.base_stat ?? s?.value ?? s?.amount ?? 0
      return { stat: { name: statName }, base_stat: baseStat }
    })
    : []
  const spriteObj = Array.isArray(node?.sprites) ? node.sprites[0]?.sprites : node?.sprites
  const artwork =
    spriteObj?.other?.['official-artwork']?.front_default ??
    spriteObj?.other?.official_artwork?.front_default ??
    node?.artwork ??
    node?.image ??
    node?.images?.officialArtwork ??
    ''
  const sprites = spriteObj && spriteObj.other
    ? spriteObj
    : {
      other: {
        'official-artwork': {
          front_default: artwork || '',
        },
      },
    }
  return { name, height, weight, types, stats, sprites }
}

export function normalizePokemonListFromGraphQL(result) {
  if (!result) return { count: 0, results: [] }
  const count =
    result?.count ??
    result?.totalCount ??
    result?.total ??
    (Array.isArray(result?.pokemons) ? result.pokemons.length : 0)
  let nodes =
    result?.pokemons ??
    result?.pokemonList ??
    result?.pokemon?.nodes ??
    (Array.isArray(result?.pokemon?.edges) ? result.pokemon.edges.map((e) => e.node) : []) ??
    []
  if (!Array.isArray(nodes)) nodes = []
  const results = nodes.map((n) => normalizePokemonFromGraphQL(n)).filter(Boolean)
  return { count, results }
}

const GQL_GET_POKEMON_BY_NAME = `query getPokemonByName($name: String, $limit: Int!, $offset: Int!) {
  pokemon_aggregate: pokemon_v2_pokemon_aggregate(where: { name: { _like: $name } }) {
    aggregate { count }
  }
  pokemons: pokemon_v2_pokemon(where: { name: { _like: $name } }, limit: $limit, offset: $offset) {
    name
    sprites: pokemon_v2_pokemonsprites { sprites }
    types: pokemon_v2_pokemontypes { pokemon_v2_type { name } }
  }
}`

export async function fetchPokemonByNameGraphQL(namePattern, limit, offset, signal) {
  const url = 'https://beta.pokeapi.co/graphql/v1beta'
  const body = {
    query: GQL_GET_POKEMON_BY_NAME,
    variables: { name: namePattern, limit, offset },
    operationName: 'getPokemonByName',
  }
  const { data } = await axios.post(url, body, {
    headers: { 'Content-Type': 'application/json' },
    signal,
  })
  const count = data?.data?.pokemon_aggregate?.aggregate?.count ?? 0
  const pokemons = data?.data?.pokemons ?? []
  const { results } = normalizePokemonListFromGraphQL({ count, pokemons })
  return { count, results }
}
