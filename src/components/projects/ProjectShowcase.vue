<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

/*
  3D drum showcase (modelled on the reference's spinning card cylinder).
  - Tiers of cards wrap a tilted cylinder.  Drag = spin (with inertia), vertical drag = tilt.
  - Wheel / arrow keys / buttons / dots step the drum.  Idle = slow auto-rotate (pauses on hover).
  - Click a card = open it full size in a browser-style viewer.
*/
const props = defineProps({ project: { type: Object, required: true }, start: { type: Number, default: 0 } })
const emit = defineEmits(['close'])

const images = computed(() => props.project.gallery || [])
const meta = computed(() => props.project.galleryMeta || [])
const n = computed(() => images.value.length)
const perRing = computed(() => Math.max(n.value, 6))
const tiers = computed(() => Math.min(3, Math.max(1, Math.ceil(12 / perRing.value))))
const step = computed(() => 360 / perRing.value)
const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const stage = ref(null), drum = ref(null), root = ref(null)
const cardEls = []
const size = ref({ cw: 240 })
const active = ref(props.start % Math.max(n.value, 1))
const viewer = ref(null)

const dims = computed(() => {
  const cw = size.value.cw, ch = Math.round(cw * 0.62)
  const R = Math.round(cw / 2 / Math.tan(Math.PI / perRing.value) + 28)
  return { cw, ch, R, ty: Math.round(ch * 1.14) }
})

const cards = computed(() => {
  const out = []
  const { R, ty } = dims.value
  for (let t = 0; t < tiers.value; t++) {
    for (let i = 0; i < perRing.value; i++) {
      const idx = (i + t * Math.ceil(n.value / 2)) % n.value
      const angle = i * step.value + (t % 2 ? step.value / 2 : 0)
      const y = (t - (tiers.value - 1) / 2) * ty
      out.push({
        key: `${t}-${i}`, idx, angle, tier: t,
        src: images.value[idx], role: meta.value[idx]?.role || 'Screen',
        title: meta.value[idx]?.title || `Screenshot ${idx + 1}`,
        delay: `${(t * perRing.value + i) * 38}ms`,
        style: { transform: `translateY(${y}px) rotateY(${angle}deg) translateZ(${R}px)` },
      })
    }
  }
  return out
})
const vars = computed(() => ({ '--cw': `${dims.value.cw}px`, '--ch': `${dims.value.ch}px` }))
const frontLabel = computed(() => `${meta.value[active.value]?.title || 'Screen'} · ${active.value + 1} / ${n.value}`)
const host = computed(() => { try { return new URL(props.project.liveUrl).host } catch { return 'digiport-eta.vercel.app' } })

/* ---------- motion state ---------- */
let spin = -(props.start % Math.max(n.value, 1)) * (360 / Math.max(n.value, 6)), vel = 0, tilt = -13
let snap = null, dragging = false, moved = 0, hovering = false, lastX = 0, lastY = 0, lastT = 0
let raf = 0, t0 = 0, last = 0
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const AUTO = 7 // degrees per second while idle

function frame(t) {
  raf = requestAnimationFrame(frame)
  if (!t0) { t0 = t; last = t }
  const dt = Math.min(0.05, (t - last) / 1000); last = t
  if (!dragging) {
    if (snap !== null) {
      const d = snap - spin
      spin += d * (1 - Math.exp(-dt * 9))
      if (Math.abs(d) < 0.04) { spin = snap; snap = null }
    } else {
      spin += vel * dt
      vel *= Math.exp(-dt * 3.4)
      if (Math.abs(vel) < 2) vel = 0
      if (!vel && !hovering && viewer.value === null && !reduced) spin += AUTO * dt
    }
  }
  const p = reduced ? 1 : clamp((t - t0) / 1300, 0, 1)
  const e = 1 - Math.pow(1 - p, 3)
  const total = spin + (1 - e) * -140
  if (drum.value) drum.value.style.transform = `rotateX(${tilt - (1 - e) * 18}deg) rotateY(${total}deg)`

  const list = cards.value
  for (let k = 0; k < list.length; k++) {
    const el = cardEls[k]
    if (!el) continue
    const facing = Math.cos(((list[k].angle + total) * Math.PI) / 180)
    const f = clamp((facing + 0.25) / 0.6, 0, 1)
    el.style.opacity = (0.2 + 0.8 * f * f * (3 - 2 * f)).toFixed(2)
    el.style.pointerEvents = facing > -0.05 ? 'auto' : 'none'
  }
  const fi = Math.round((((-total % 360) + 360) % 360) / step.value) % perRing.value
  if (fi % n.value !== active.value) active.value = fi % n.value
}

function onDown(ev) {
  if (ev.button > 0 || viewer.value !== null) return
  dragging = true; moved = 0; vel = 0; snap = null
  lastX = ev.clientX; lastY = ev.clientY; lastT = performance.now()
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp, { once: true })
  window.addEventListener('pointercancel', onUp, { once: true })
}
function onMove(ev) {
  const now = performance.now(), dx = ev.clientX - lastX, dy = ev.clientY - lastY
  const dts = Math.max(0.008, (now - lastT) / 1000)
  spin += dx * 0.32
  tilt = clamp(tilt + dy * 0.1, -32, -3)
  vel = vel * 0.55 + ((dx * 0.32) / dts) * 0.45
  vel = clamp(vel, -520, 520)
  moved += Math.abs(dx) + Math.abs(dy)
  lastX = ev.clientX; lastY = ev.clientY; lastT = now
}
function onUp() {
  dragging = false
  window.removeEventListener('pointermove', onMove)
  if (performance.now() - lastT > 90) vel = 0
}
function onWheel(ev) {
  if (viewer.value !== null) return
  snap = null
  vel = clamp(vel - (ev.deltaY + ev.deltaX) * 0.9, -420, 420)
}

function go(dir) {
  const base = Math.round(spin / step.value) * step.value
  jump(base - dir * step.value)
}
function goTo(j) {
  const d = ((((-j * step.value - spin) % 360) + 540) % 360) - 180
  jump(spin + d)
}
function jump(target) {
  vel = 0
  if (reduced) { spin = target; snap = null } else snap = target
}

/* ---------- full-size viewer ---------- */
function openViewer(idx, force = false) {
  if (!force && moved > 6) return
  viewer.value = idx
  nextTick(() => root.value?.querySelector('.shot-viewer__close')?.focus())
}
function closeViewer() {
  viewer.value = null
  nextTick(() => stage.value?.focus())
}
function viewerStep(dir) { viewer.value = (viewer.value + dir + n.value) % n.value }
const viewerMeta = computed(() => (viewer.value === null ? null : meta.value[viewer.value] || { role: 'Screen', title: `Screenshot ${viewer.value + 1}` }))

function onKey(ev) {
  if (ev.key === 'Escape') { ev.preventDefault(); return viewer.value !== null ? closeViewer() : emit('close') }
  if (viewer.value !== null) {
    if (ev.key === 'ArrowRight') viewerStep(1)
    if (ev.key === 'ArrowLeft') viewerStep(-1)
    return
  }
  if (ev.key === 'ArrowRight') go(1)
  if (ev.key === 'ArrowLeft') go(-1)
  if (ev.key === 'Enter' && document.activeElement === stage.value) openViewer(active.value, true)
}

let ro, opener
function measure() {
  if (!stage.value) return
  const w = stage.value.clientWidth, h = stage.value.clientHeight
  const k = tiers.value === 1 ? 1.4 : tiers.value === 2 ? 2.4 : 3.1
  size.value = { cw: Math.round(clamp(Math.min(h / k, w / 3), 110, 320)) }
}
onMounted(() => {
  opener = document.activeElement
  measure()
  ro = new ResizeObserver(measure); ro.observe(stage.value)
  window.addEventListener('keydown', onKey)
  raf = requestAnimationFrame(frame)
  nextTick(() => stage.value?.focus({ preventScroll: true }))
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); ro?.disconnect()
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('pointermove', onMove)
  opener?.focus?.()
})
</script>

<template>
  <div ref="root" class="project-showcase drum-showcase" role="dialog" aria-modal="true" :aria-label="`${project.title} project showcase`">
    <button class="project-showcase__close" type="button" @click="emit('close')" aria-label="Close showcase">×</button>
    <div class="project-showcase__meta">
      <span>{{ project.category }}</span>
      <strong>{{ project.title }}</strong>
      <small>{{ frontLabel }}</small>
    </div>

    <div
      ref="stage" class="drum-stage" data-cursor="drag" tabindex="0" role="group" aria-roledescription="3D carousel"
      :aria-label="`${project.title} screenshots. Drag or use the arrow keys to spin, press Enter to open the front card.`"
      @pointerdown="onDown" @wheel.prevent="onWheel"
    >
      <div class="drum-ground" aria-hidden="true"></div>
      <div ref="drum" class="drum" :style="vars">
        <div v-for="(c, k) in cards" :key="c.key" :ref="(el) => (cardEls[k] = el)" class="drum__card" :style="c.style">
          <span class="drum__tag" aria-hidden="true"><small>{{ c.role }}</small>{{ c.title }}</span>
          <button
            class="drum__face" type="button" data-cursor="open" :style="{ '--d': c.delay }"
            :aria-label="`Open ${c.title} full size`"
            @click="openViewer(c.idx)" @pointerenter="hovering = true" @pointerleave="hovering = false"
          >
            <span class="drum__bar" aria-hidden="true"><i></i><i></i><i></i></span>
            <img :src="c.src" :alt="`${project.title}: ${c.title}`" draggable="false" />
          </button>
        </div>
      </div>
    </div>

    <div class="project-showcase__controls">
      <button type="button" @click="go(-1)" aria-label="Previous screenshot">←</button>
      <div class="project-showcase__dots">
        <button v-for="(_, j) in images" :key="j" type="button" :class="{ active: active === j }" @click="goTo(j)" :aria-label="`Go to ${meta[j]?.title || 'screenshot ' + (j + 1)}`"></button>
      </div>
      <button type="button" @click="go(1)" aria-label="Next screenshot">→</button>
    </div>
    <p class="project-showcase__hint">Drag to spin · scroll or ← → to step · click a card to open it · Esc to close</p>

    <Transition name="viewer">
      <div v-if="viewer !== null" class="shot-viewer" role="dialog" aria-modal="true" :aria-label="`${viewerMeta.title}, full size`" @click.self="closeViewer">
        <div class="shot-viewer__win">
          <div class="shot-viewer__bar">
            <span class="shot-viewer__dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="shot-viewer__url"><em>{{ host }}</em> / <b>{{ viewerMeta.role.toLowerCase() }}</b> / {{ viewerMeta.title.toLowerCase().replace(/ /g, '-') }}</span>
            <a v-if="project.liveUrl" class="shot-viewer__live" :href="project.liveUrl" target="_blank" rel="noreferrer">Live site ↗</a>
            <button class="shot-viewer__close" type="button" @click="closeViewer" aria-label="Close full-size view">×</button>
          </div>
          <div class="shot-viewer__body"><img :src="images[viewer]" :alt="`${project.title}: ${viewerMeta.title}`" /></div>
          <div class="shot-viewer__foot">
            <button type="button" @click="viewerStep(-1)" aria-label="Previous screenshot">←</button>
            <span><small>{{ viewerMeta.role }}</small>{{ viewerMeta.title }} <em>{{ viewer + 1 }} / {{ n }}</em></span>
            <button type="button" @click="viewerStep(1)" aria-label="Next screenshot">→</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
