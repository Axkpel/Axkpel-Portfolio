<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

/* Hover cursor ring from the reference: a soft ring trails the pointer, grows over
   links/cards, and turns into a labelled disc (DRAG / OPEN) over [data-cursor] zones.
   Desktop mouse only; skipped for touch and reduced-motion. The native cursor stays. */
const enabled = ref(false)
const ring = ref(null), label = ref('')
let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false
const INTERACTIVE = 'a[href],button,[role="button"],summary,select,.dash-card,.project-library-card'

function setMode(m) { if (ring.value && ring.value.dataset.mode !== m) ring.value.dataset.mode = m }
function tick() {
  rx += (x - rx) * 0.22; ry += (y - ry) * 0.22
  if (ring.value) ring.value.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`
  raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0
}
function move(e) {
  x = e.clientX; y = e.clientY
  const c = e.target instanceof Element ? e.target.closest('.dash-card,.project-library-card') : null
  if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${x - r.left}px`); c.style.setProperty('--my', `${y - r.top}px`) }
  if (!shown) { rx = x; ry = y; shown = true; ring.value?.classList.add('is-on') }
  if (!raf) raf = requestAnimationFrame(tick)
}
function over(e) {
  const t = e.target
  if (!(t instanceof Element)) return
  if (t.closest('input,textarea,[contenteditable="true"]')) { label.value = ''; return setMode('text') }
  const z = t.closest('[data-cursor]')
  if (z) { const k = z.getAttribute('data-cursor'); label.value = k.toUpperCase(); return setMode(k) }
  label.value = ''
  setMode(t.closest(INTERACTIVE) ? 'link' : 'idle')
}
const down = () => ring.value?.classList.add('is-down')
const up = () => ring.value?.classList.remove('is-down')
const leave = () => { shown = false; ring.value?.classList.remove('is-on') }

onMounted(async () => {
  const ok = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!ok) return
  enabled.value = true
  document.documentElement.classList.add('has-cursor-ring')
  await nextTick()
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerover', over, { passive: true })
  window.addEventListener('pointerdown', down); window.addEventListener('pointerup', up)
  document.documentElement.addEventListener('mouseleave', leave)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  document.documentElement.classList.remove('has-cursor-ring')
  window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over)
  window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up)
  document.documentElement.removeEventListener('mouseleave', leave)
})
</script>

<template>
  <div v-if="enabled" ref="ring" class="cursor-ring" data-mode="idle" aria-hidden="true"><span>{{ label }}</span></div>
</template>
