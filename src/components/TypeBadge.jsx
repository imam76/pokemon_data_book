import React from 'react'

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

export default function TypeBadge({ type }) {
  const name = type?.type?.name || type
  const color = TYPE_COLORS[name] || '#888'
  const toRgb = (hex) => {
    const h = hex.replace('#', '')
    const b = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
    const n = parseInt(b, 16)
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
  }
  const lum = (c) => {
    const s = [c.r, c.g, c.b].map((v) => {
      const x = v / 255
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2]
  }
  const contrast = (bg, fg) => {
    const L1 = lum(toRgb(bg))
    const L2 = lum(toRgb(fg))
    const hi = Math.max(L1, L2)
    const lo = Math.min(L1, L2)
    return (hi + 0.05) / (lo + 0.05)
  }
  const black = '#0b1220'
  const white = '#ffffff'
  const textColor = contrast(color, white) >= contrast(color, black) ? white : black
  return (
    <span
      className="px-2.5 pt-1 pb-1.5 text-xs font-bold rounded-full shadow-md ring-1 ring-black/10 leading-none tracking-wide"
      style={{ backgroundColor: color, color: textColor }}
      aria-label={`Type ${name}`}
    >
      {String(name).toUpperCase()}
    </span>
  )
}
