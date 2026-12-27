import { useCallback, useSyncExternalStore } from 'react'
import { useAuth } from '../context/AuthContext'

// DEMO: likes and saves live in localStorage, one list per user (plus one for guests).
// When the Node server is ready, replace read/write with API calls.
const EVENT = 'revizone-reactions'
const memory = new Map() // fallback when storage is unavailable

function read(key) {
  if (memory.has(key)) return memory.get(key)
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value)
    memory.delete(key)
  } catch {
    memory.set(key, value)
  }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(onChange) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener('storage', onChange) // other tabs
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

function parse(raw) {
  try {
    const data = JSON.parse(raw)
    return { like: data?.like ?? [], save: data?.save ?? [] }
  } catch {
    return { like: [], save: [] }
  }
}

/** type: 'like' | 'save' — id: the card's link, so copies of one item stay in sync */
export function useReaction(type, id) {
  const { user } = useAuth()
  const key = `revizone-reactions:${user?.id ?? 'guest'}`
  const active = useSyncExternalStore(subscribe, () => parse(read(key))[type].includes(id))

  const toggle = useCallback(() => {
    const data = parse(read(key))
    data[type] = data[type].includes(id) ? data[type].filter((x) => x !== id) : [...data[type], id]
    write(key, JSON.stringify(data))
  }, [key, type, id])

  return [active, toggle]
}

/** Everything the current user has liked and saved: { like: [ids], save: [ids] }, oldest first */
export function useReactionLists() {
  const { user } = useAuth()
  const key = `revizone-reactions:${user?.id ?? 'guest'}`
  const raw = useSyncExternalStore(subscribe, () => read(key))
  return parse(raw)
}
