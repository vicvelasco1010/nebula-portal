import type { LucideIcon } from 'lucide-react'
import {
  Clapperboard,
  Gamepad2,
  Home,
  ImageIcon,
  Link2,
  Newspaper,
  Play,
  StickyNote,
  Swords,
  Tv,
} from 'lucide-react'

export type NavLinkDef = {
  to: string
  label: string
  icon: LucideIcon
  protected: boolean
}

export const NAV: NavLinkDef[] = [
  { to: '/', label: 'Deck', icon: Home, protected: false },
  { to: '/matches', label: 'Matches', icon: Swords, protected: true },
  { to: '/notes', label: 'Notes', icon: StickyNote, protected: true },
  { to: '/news', label: 'News', icon: Newspaper, protected: true },
  { to: '/arcade', label: 'Arcade', icon: Gamepad2, protected: true },
  { to: '/links', label: 'Links', icon: Link2, protected: true },
]

export const SERVICE_TILES = [
  { id: 'plex', title: 'Plex', path: '/links/plex', icon: Play, envKey: 'VITE_PLEX_URL' as const, emoji: '▶' },
  { id: 'seer', title: 'Overseerr', path: '/links/seer', icon: Clapperboard, envKey: 'VITE_OVERSEERR_URL' as const, emoji: '🎬' },
  { id: 'immich', title: 'Immich', path: '/links/immich', icon: ImageIcon, envKey: 'VITE_IMMICH_URL' as const, emoji: '🖼' },
  { id: 'stash', title: 'Stash', path: '/links/stash', icon: Tv, envKey: 'VITE_STASH_URL' as const, emoji: '📁' },
]

export function envUrl(key: (typeof SERVICE_TILES)[number]['envKey']) {
  const v = import.meta.env[key]
  return typeof v === 'string' && v.length > 0 ? v : undefined
}
