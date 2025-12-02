# Pokémon App

A responsive React app that consumes `https://pokeapi.co/` to list Pokémon and show details with routing, pagination, search, accessible UI, and smooth transitions.

## Prasyarat

- Node.js 18+
- pnpm 8+

## Instalasi

```sh
pnpm install
pnpm add react-router-dom@^7
```

## Menjalankan

```sh
pnpm run dev
```

Buka `http://localhost:5173/`.

## TailwindCSS

Sudah terintegrasi TailwindCSS. Anda bisa menulis kelas utilitas langsung pada komponen.

Konfigurasi:
- `tailwind.config.js` mengatur `content` ke `./index.html` dan `./src/**/*.{js,jsx}`
- `postcss.config.js` memuat plugin `tailwindcss` dan `autoprefixer`
- `src/index.css` berisi direktif `@tailwind base; @tailwind components; @tailwind utilities;`

## Build produksi

```sh
pnpm run build
pnpm run preview
```

## Fitur

- Daftar Pokémon paginasi 20/item
- Pencarian nama realtime
- Artwork resmi dan lencana tipe
- Halaman detail dengan konversi tinggi/berat dan grafik stat
- Transisi pemuatan halus, alt text, ARIA, fokus/hover

## Aksesibilitas

- Kontras warna, alt text pada gambar, label ARIA, fokus yang terlihat

## Struktur

- `src/pages/PokemonList.jsx`
- `src/pages/PokemonDetail.jsx`
- `src/pages/NotFound.jsx`
- `src/lib/pokeapi.js`
- `src/components/*`
- `src/pokemon.css`
