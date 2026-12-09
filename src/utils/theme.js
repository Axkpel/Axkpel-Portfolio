// Single source of truth for the portfolio themes.
// `id` lands on <html data-theme="…"> and in localStorage ('dark' and 'light' keep the original keys).
export const THEMES = Object.freeze([
  { id: 'dark', name: 'Dark Roast', hint: 'Espresso brown', scheme: 'dark', meta: '#100f0d', swatch: ['#0b0a09', '#27190f', '#f2a65a'] },
  { id: 'light', name: 'Latte', hint: 'Warm cream', scheme: 'light', meta: '#f5efe7', swatch: ['#f5efe7', '#fffaf3', '#c87535'] },
  { id: 'midnight', name: 'Midnight', hint: 'Navy & amber', scheme: 'dark', meta: '#070a16', swatch: ['#070a16', '#16224a', '#f2a65a'] },
])
const KEY = 'portfolio-theme'
const byId = (id) => THEMES.find((t) => t.id === id)
function read() { try { return localStorage.getItem(KEY) } catch { return null } }
function write(v) { try { localStorage.setItem(KEY, v) } catch { /* storage can be blocked */ } }

export function initialTheme() {
  const saved = read()
  if (byId(saved)) return saved
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
export function paintTheme(id) {
  const t = byId(id) || THEMES[0]
  const root = document.documentElement
  root.dataset.theme = t.id
  root.style.colorScheme = t.scheme
  for (const [name, value] of [['theme-color', t.meta], ['color-scheme', t.scheme]]) {
    let m = document.querySelector(`meta[name="${name}"]`)
    if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m) }
    m.content = value
  }
  return t.id
}
// Cross-fades where supported; instant otherwise or with reduced motion.
export function setTheme(id) {
  const apply = () => { paintTheme(id); write(id) }
  const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !calm) document.startViewTransition(apply)
  else apply()
}
export function initTheme() { return paintTheme(initialTheme()) }
